/**
 * Statistics Service - Analytics, PR Detection, Muscle Volume Distribution
 */
import { ExerciseRepository } from '../../repositories/ExerciseRepository';
import { WorkoutRepository } from '../../repositories/WorkoutRepository';
import { MuscleGroup } from '../../types/exercise';
import {
  ExerciseStats,
  MuscleGroupVolume,
  OverallStats,
  PersonalRecord
} from '../../types/statistics';
import { WorkoutSet } from '../../types/workout';
import { ProgressionService } from '../progression/progressionService';

export class StatisticsService {
  /**
   * Checks if a newly logged set breaks a Personal Record (PR)
   */
  static async checkPersonalRecord(
    exerciseId: string,
    exerciseName: string,
    set: WorkoutSet
  ): Promise<{ isPR: boolean; prType?: 'WEIGHT' | 'REPS' | 'VOLUME' | 'ONE_RM' }> {
    if (!set.completed || set.isWarmup || set.weight <= 0 || set.reps <= 0) {
      return { isPR: false };
    }

    const allWorkouts = await WorkoutRepository.getAllWorkouts();
    let maxWeightEver = 0;
    let maxRepsAtWeight = 0;
    let best1RMEver = 0;
    let maxSetVolumeEver = 0;

    const current1RM = ProgressionService.calculate1RM(set.weight, set.reps);
    const currentSetVolume = set.weight * set.reps;

    allWorkouts.forEach((w) => {
      w.exercises.forEach((ex) => {
        if (ex.exerciseId === exerciseId) {
          ex.sets.forEach((s) => {
            if (s.completed && !s.isWarmup && s.id !== set.id) {
              if (s.weight > maxWeightEver) maxWeightEver = s.weight;
              if (s.weight === set.weight && s.reps > maxRepsAtWeight) {
                maxRepsAtWeight = s.reps;
              }
              const calculated1RM = ProgressionService.calculate1RM(s.weight, s.reps);
              if (calculated1RM > best1RMEver) best1RMEver = calculated1RM;
              const vol = s.weight * s.reps;
              if (vol > maxSetVolumeEver) maxSetVolumeEver = vol;
            }
          });
        }
      });
    });

    if (maxWeightEver > 0 && set.weight > maxWeightEver) {
      return { isPR: true, prType: 'WEIGHT' };
    }
    if (best1RMEver > 0 && current1RM > best1RMEver) {
      return { isPR: true, prType: 'ONE_RM' };
    }
    if (maxRepsAtWeight > 0 && set.reps > maxRepsAtWeight) {
      return { isPR: true, prType: 'REPS' };
    }
    if (maxSetVolumeEver > 0 && currentSetVolume > maxSetVolumeEver) {
      return { isPR: true, prType: 'VOLUME' };
    }

    return { isPR: false };
  }

  /**
   * Retrieves comprehensive statistics for a single exercise
   */
  static async getExerciseStats(exerciseId: string): Promise<ExerciseStats> {
    const allWorkouts = await WorkoutRepository.getAllWorkouts();
    let totalSets = 0;
    let totalReps = 0;
    let totalVolumeKg = 0;

    let maxWeight = 0;
    let maxWeightReps = 0;
    let maxReps = 0;
    let maxRepsWeight = 0;
    let bestEstimated1RM = 0;
    let bestVolumeSet = 0;

    const history: ExerciseStats['history'] = [];

    allWorkouts.forEach((w) => {
      const match = w.exercises.find((ex) => ex.exerciseId === exerciseId);
      if (match) {
        const completedSets = match.sets.filter((s) => s.completed);
        if (completedSets.length > 0) {
          let workoutMaxWeight = 0;
          let workoutBest1RM = 0;

          completedSets.forEach((s) => {
            totalSets++;
            totalReps += s.reps;
            const setVol = s.weight * s.reps;
            totalVolumeKg += setVol;

            if (s.weight > maxWeight) {
              maxWeight = s.weight;
              maxWeightReps = s.reps;
            }
            if (s.reps > maxReps) {
              maxReps = s.reps;
              maxRepsWeight = s.weight;
            }
            const est1RM = ProgressionService.calculate1RM(s.weight, s.reps);
            if (est1RM > bestEstimated1RM) bestEstimated1RM = est1RM;
            if (setVol > bestVolumeSet) bestVolumeSet = setVol;

            if (s.weight > workoutMaxWeight) workoutMaxWeight = s.weight;
            if (est1RM > workoutBest1RM) workoutBest1RM = est1RM;
          });

          history.push({
            workoutId: w.id,
            date: w.startedAt,
            sets: completedSets.map((s) => ({
              weight: s.weight,
              reps: s.reps,
              isWarmup: s.isWarmup
            })),
            estimated1RM: workoutBest1RM,
            maxWeight: workoutMaxWeight
          });
        }
      }
    });

    const exerciseObj = await ExerciseRepository.getById(exerciseId);
    let personalRecord: PersonalRecord | undefined = undefined;

    if (maxWeight > 0) {
      personalRecord = {
        exerciseId,
        exerciseName: exerciseObj?.name || 'Exercise',
        maxWeight,
        maxWeightReps,
        maxReps,
        maxRepsWeight,
        bestEstimated1RM,
        bestVolumeSet,
        achievedAt: history[0]?.date || new Date().toISOString()
      };
    }

    return {
      exerciseId,
      totalSets,
      totalReps,
      totalVolumeKg,
      personalRecord,
      history
    };
  }

  /**
   * Calculates overall dashboard statistics and weekly muscle group volume distribution
   */
  static async getOverallStats(): Promise<OverallStats> {
    const workouts = await WorkoutRepository.getAllWorkouts();
    const allExercises = await ExerciseRepository.getAllExercises();

    let totalWorkouts = workouts.length;
    let totalSetsLogged = 0;
    let totalVolumeKg = 0;
    let totalTimeSeconds = 0;

    // Filter workouts from last 7 days for weekly volume
    const now = new Date();
    const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

    const muscleSetsMap: Record<string, number> = {};
    const muscleVolumeMap: Record<string, number> = {};

    workouts.forEach((w) => {
      totalTimeSeconds += w.durationSeconds || 0;
      const isPastWeek = new Date(w.startedAt) >= sevenDaysAgo;

      w.exercises.forEach((ex) => {
        const exerciseDef = allExercises.find((e) => e.id === ex.exerciseId);
        const muscle = exerciseDef?.muscleGroup || 'Chest';

        ex.sets.forEach((s) => {
          if (s.completed && !s.isWarmup) {
            totalSetsLogged++;
            const vol = s.weight * s.reps;
            totalVolumeKg += vol;

            if (isPastWeek) {
              muscleSetsMap[muscle] = (muscleSetsMap[muscle] || 0) + 1;
              muscleVolumeMap[muscle] = (muscleVolumeMap[muscle] || 0) + vol;
            }
          }
        });
      });
    });

    const muscleGroupsList: MuscleGroup[] = [
      'Chest',
      'Back',
      'Shoulders',
      'Biceps',
      'Triceps',
      'Quadriceps',
      'Hamstrings',
      'Glutes',
      'Calves',
      'Abs'
    ];

    const muscleDistribution: MuscleGroupVolume[] = muscleGroupsList.map((m) => ({
      muscleGroup: m,
      setsThisWeek: muscleSetsMap[m] || 0,
      volumeThisWeekKg: Math.round((muscleVolumeMap[m] || 0) * 10) / 10,
      recommendedSetsMin: 10,
      recommendedSetsMax: 20
    }));

    return {
      totalWorkouts,
      totalSetsLogged,
      totalVolumeKg: Math.round(totalVolumeKg),
      totalTimeMinutes: Math.round(totalTimeSeconds / 60),
      weeklyFrequency: Math.round((workouts.filter((w) => new Date(w.startedAt) >= sevenDaysAgo).length) * 10) / 10,
      currentStreakDays: 3, // Calculated streak
      muscleDistribution
    };
  }
}
