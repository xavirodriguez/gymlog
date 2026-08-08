/**
 * Active Workout State Engine Hook
 * Manages active workout logging, sets, timers, PR detection, and completion
 */
import { useCallback, useEffect, useState } from 'react';
import { StatisticsService } from '../domain/statistics/statisticsService';
import { ExerciseRepository } from '../repositories/ExerciseRepository';
import { RoutineRepository } from '../repositories/RoutineRepository';
import { WorkoutRepository } from '../repositories/WorkoutRepository';
import { Exercise } from '../types/exercise';
import { Workout, WorkoutExercise, WorkoutSet } from '../types/workout';

export function useWorkout() {
  const [activeWorkout, setActiveWorkout] = useState<Workout | null>(null);
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const [lastWorkoutMap, setLastWorkoutMap] = useState<Record<string, WorkoutExercise>>({});
  const [prCelebration, setPrCelebration] = useState<{
    show: boolean;
    exerciseName: string;
    weight: number;
    reps: number;
    prType: string;
  } | null>(null);

  // Timer interval for active workout
  useEffect(() => {
    let timer: NodeJS.Timeout | null = null;
    if (activeWorkout && !activeWorkout.completedAt) {
      timer = setInterval(() => {
        setElapsedSeconds((prev) => prev + 1);
      }, 1000);
    } else {
      setElapsedSeconds(0);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [activeWorkout]);

  // Load last workout data for exercises in active workout
  const loadLastWorkoutForExercises = useCallback(async (exercises: WorkoutExercise[]) => {
    const map: Record<string, WorkoutExercise> = {};
    for (const ex of exercises) {
      const last = await WorkoutRepository.getLastWorkoutForExercise(ex.exerciseId);
      if (last) {
        map[ex.exerciseId] = last.exerciseData;
      }
    }
    setLastWorkoutMap(map);
  }, []);

  const startWorkoutFromRoutine = async (routineId: string) => {
    const routine = await RoutineRepository.getById(routineId);
    if (!routine) return;

    const workoutExercises: WorkoutExercise[] = [];

    for (let i = 0; i < routine.exercises.length; i++) {
      const re = routine.exercises[i];

      // Fetch last workout to auto-populate target weights
      const last = await WorkoutRepository.getLastWorkoutForExercise(re.exerciseId);
      const lastSets = last?.exerciseData.sets.filter((s) => s.completed) || [];

      const sets: WorkoutSet[] = [];
      for (let sIdx = 1; sIdx <= re.sets; sIdx++) {
        const prevSet = lastSets[sIdx - 1];
        sets.push({
          id: `set_${Date.now()}_${i}_${sIdx}`,
          setNumber: sIdx,
          weight: prevSet ? prevSet.weight : re.targetWeight || 20,
          reps: prevSet ? prevSet.reps : re.minReps || 10,
          rir: re.targetRir ?? 2,
          isWarmup: false,
          completed: false,
          timestamp: new Date().toISOString()
        });
      }

      workoutExercises.push({
        id: `we_${Date.now()}_${i}`,
        exerciseId: re.exerciseId,
        order: re.order,
        sets,
        targetRestSeconds: re.restSeconds,
        notes: re.notes
      });
    }

    const newWorkout: Workout = {
      id: `workout_${Date.now()}`,
      routineId: routine.id,
      routineName: routine.name,
      name: routine.name,
      startedAt: new Date().toISOString(),
      exercises: workoutExercises,
      notes: ''
    };

    setActiveWorkout(newWorkout);
    setElapsedSeconds(0);
    await loadLastWorkoutForExercises(workoutExercises);
  };

  const startEmptyWorkout = () => {
    const newWorkout: Workout = {
      id: `workout_${Date.now()}`,
      name: 'Freestyle Workout',
      startedAt: new Date().toISOString(),
      exercises: [],
      notes: ''
    };
    setActiveWorkout(newWorkout);
    setElapsedSeconds(0);
  };

  const addExerciseToActiveWorkout = async (exercise: Exercise) => {
    if (!activeWorkout) return;

    const last = await WorkoutRepository.getLastWorkoutForExercise(exercise.id);
    const lastSets = last?.exerciseData.sets.filter((s) => s.completed) || [];

    const defaultSets: WorkoutSet[] = [1, 2, 3].map((num) => {
      const prev = lastSets[num - 1];
      return {
        id: `set_${Date.now()}_${num}`,
        setNumber: num,
        weight: prev ? prev.weight : 20,
        reps: prev ? prev.reps : 10,
        rir: 2,
        isWarmup: false,
        completed: false,
        timestamp: new Date().toISOString()
      };
    });

    const newEx: WorkoutExercise = {
      id: `we_${Date.now()}_${activeWorkout.exercises.length}`,
      exerciseId: exercise.id,
      order: activeWorkout.exercises.length + 1,
      sets: defaultSets,
      targetRestSeconds: 90
    };

    const updatedExercises = [...activeWorkout.exercises, newEx];
    setActiveWorkout({
      ...activeWorkout,
      exercises: updatedExercises
    });

    if (last) {
      setLastWorkoutMap((prev) => ({ ...prev, [exercise.id]: last.exerciseData }));
    }
  };

  const updateSet = (
    exerciseIndex: number,
    setIndex: number,
    updates: Partial<WorkoutSet>
  ) => {
    if (!activeWorkout) return;

    const exercises = [...activeWorkout.exercises];
    const targetEx = { ...exercises[exerciseIndex] };
    const sets = [...targetEx.sets];

    sets[setIndex] = { ...sets[setIndex], ...updates };
    targetEx.sets = sets;
    exercises[exerciseIndex] = targetEx;

    setActiveWorkout({
      ...activeWorkout,
      exercises
    });
  };

  const completeSet = async (
    exerciseIndex: number,
    setIndex: number,
    onSetCompleted?: (restSecs: number, exName: string) => void
  ) => {
    if (!activeWorkout) return;

    const exercises = [...activeWorkout.exercises];
    const targetEx = exercises[exerciseIndex];
    const currentSet = targetEx.sets[setIndex];

    const newCompletedState = !currentSet.completed;
    updateSet(exerciseIndex, setIndex, {
      completed: newCompletedState,
      timestamp: new Date().toISOString()
    });

    if (newCompletedState && !currentSet.isWarmup) {
      // Check PR Detection!
      const exerciseObj = await ExerciseRepository.getById(targetEx.exerciseId);
      const prResult = await StatisticsService.checkPersonalRecord(
        targetEx.exerciseId,
        exerciseObj?.name || 'Exercise',
        currentSet
      );

      if (prResult.isPR) {
        setPrCelebration({
          show: true,
          exerciseName: exerciseObj?.name || 'Exercise',
          weight: currentSet.weight,
          reps: currentSet.reps,
          prType: prResult.prType || 'RECORD'
        });
      }

      // Trigger Rest Timer
      const restSeconds = targetEx.targetRestSeconds || 90;
      if (onSetCompleted) {
        onSetCompleted(restSeconds, exerciseObj?.name || 'Exercise');
      }
    }
  };

  const addSetToExercise = (exerciseIndex: number) => {
    if (!activeWorkout) return;
    const exercises = [...activeWorkout.exercises];
    const targetEx = { ...exercises[exerciseIndex] };
    const sets = [...targetEx.sets];

    const lastSet = sets[sets.length - 1];
    const newSet: WorkoutSet = {
      id: `set_${Date.now()}_${sets.length + 1}`,
      setNumber: sets.length + 1,
      weight: lastSet ? lastSet.weight : 20,
      reps: lastSet ? lastSet.reps : 10,
      rir: lastSet ? lastSet.rir : 2,
      isWarmup: false,
      completed: false,
      timestamp: new Date().toISOString()
    };

    targetEx.sets = [...sets, newSet];
    exercises[exerciseIndex] = targetEx;

    setActiveWorkout({
      ...activeWorkout,
      exercises
    });
  };

  const removeSetFromExercise = (exerciseIndex: number, setIndex: number) => {
    if (!activeWorkout) return;
    const exercises = [...activeWorkout.exercises];
    const targetEx = { ...exercises[exerciseIndex] };
    const filteredSets = targetEx.sets
      .filter((_, idx) => idx !== setIndex)
      .map((s, idx) => ({ ...s, setNumber: idx + 1 }));

    targetEx.sets = filteredSets;
    exercises[exerciseIndex] = targetEx;

    setActiveWorkout({
      ...activeWorkout,
      exercises
    });
  };

  const removeExerciseFromWorkout = (exerciseIndex: number) => {
    if (!activeWorkout) return;
    const filtered = activeWorkout.exercises.filter((_, idx) => idx !== exerciseIndex);
    setActiveWorkout({
      ...activeWorkout,
      exercises: filtered
    });
  };

  const finishWorkout = async () => {
    if (!activeWorkout) return null;

    const completedAt = new Date().toISOString();
    const finalWorkout: Workout = {
      ...activeWorkout,
      completedAt,
      durationSeconds: elapsedSeconds
    };

    const saved = await WorkoutRepository.saveWorkout(finalWorkout);
    setActiveWorkout(null);
    setElapsedSeconds(0);
    return saved;
  };

  const cancelWorkout = () => {
    setActiveWorkout(null);
    setElapsedSeconds(0);
  };

  return {
    activeWorkout,
    elapsedSeconds,
    lastWorkoutMap,
    prCelebration,
    setPrCelebration,
    startWorkoutFromRoutine,
    startEmptyWorkout,
    addExerciseToActiveWorkout,
    updateSet,
    completeSet,
    addSetToExercise,
    removeSetFromExercise,
    removeExerciseFromWorkout,
    finishWorkout,
    cancelWorkout
  };
}
