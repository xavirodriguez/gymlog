/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo, useState } from 'react';
import { Header } from './components/common/Header';
import { DashboardScreen } from './screens/DashboardScreen';
import { ExerciseCatalogScreen } from './screens/ExerciseCatalogScreen';
import { RoutinesScreen } from './screens/RoutinesScreen';
import { useExercises } from './hooks/useExercises';
import { useRoutines } from './hooks/useRoutines';
import { useWorkout } from './hooks/useWorkout';
import { WorkoutRepository } from './repositories/WorkoutRepository';
import { ExerciseDetailScreen } from './screens/ExerciseDetailScreen';
import { ActiveWorkoutScreen } from './screens/ActiveWorkoutScreen';
import { Exercise } from './types/exercise';
import { Workout } from './types/workout';

export default function App() {
  const [currentTab, setCurrentTab] = useState('dashboard');
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null);
  const [recentWorkouts, setRecentWorkouts] = useState<Workout[]>([]);
  const { exercises } = useExercises();
  const { routines } = useRoutines();
  const workout = useWorkout();

  React.useEffect(() => {
    WorkoutRepository.getAllWorkouts().then(setRecentWorkouts);
  }, [workout.activeWorkout]);

  const allExercises = useMemo(() => exercises, [exercises]);
  const startRoutine = (routineId: string) => {
    void workout.startWorkoutFromRoutine(routineId);
  };

  const content = workout.activeWorkout ? (
    <ActiveWorkoutScreen
      activeWorkout={workout.activeWorkout}
      elapsedSeconds={workout.elapsedSeconds}
      lastWorkoutMap={workout.lastWorkoutMap}
      prCelebration={workout.prCelebration}
      setPrCelebration={workout.setPrCelebration}
      allExercises={allExercises}
      onUpdateSet={workout.updateSet}
      onCompleteSet={workout.completeSet}
      onAddSet={workout.addSetToExercise}
      onRemoveSet={workout.removeSetFromExercise}
      onRemoveExercise={workout.removeExerciseFromWorkout}
      onAddExercise={workout.addExerciseToActiveWorkout}
      onFinishWorkout={() => { void workout.finishWorkout(); }}
      onCancelWorkout={workout.cancelWorkout}
    />
  ) : currentTab === 'routines' ? (
    <RoutinesScreen allExercises={allExercises} onStartWorkout={startRoutine} />
  ) : currentTab === 'exercises' ? (
    selectedExercise ? (
      <ExerciseDetailScreen
        exercise={selectedExercise}
        onBack={() => setSelectedExercise(null)}
        onAddToWorkout={workout.addExerciseToActiveWorkout}
        hasActiveWorkout={Boolean(workout.activeWorkout)}
      />
    ) : (
      <ExerciseCatalogScreen onSelectExercise={setSelectedExercise} />
    )
  ) : (
    <DashboardScreen
      routines={routines}
      allExercises={allExercises}
      recentWorkouts={recentWorkouts}
      onStartRoutine={startRoutine}
      onStartFreestyle={workout.startEmptyWorkout}
      onSelectTab={setCurrentTab}
      onSelectWorkout={() => setCurrentTab('history')}
    />
  );

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <Header
        currentTab={currentTab}
        onSelectTab={(tab) => {
          setSelectedExercise(null);
          setCurrentTab(tab);
        }}
        hasActiveWorkout={Boolean(workout.activeWorkout)}
        onOpenActiveWorkout={() => undefined}
      />
      <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">{content}</main>
    </div>
  );
}
