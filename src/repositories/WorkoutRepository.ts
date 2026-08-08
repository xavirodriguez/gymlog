/**
 * WorkoutRepository - Manages completed workout logs, history, and last workout fetching
 */
import { dbAdapter } from '../storage/dbAdapter';
import { Workout, WorkoutExercise } from '../types/workout';

export class WorkoutRepository {
  static async getAllWorkouts(): Promise<Workout[]> {
    const workouts = await dbAdapter.getAll<Workout>('workouts');
    // Sort descending by startedAt
    return workouts.sort((a, b) => new Date(b.startedAt).getTime() - new Date(a.startedAt).getTime());
  }

  static async getById(id: string): Promise<Workout | null> {
    const workout = await dbAdapter.getById<Workout>('workouts', id);
    return workout;
  }

  static async saveWorkout(workout: Workout): Promise<Workout> {
    // Calculate totals
    let totalVol = 0;
    let setCnt = 0;

    workout.exercises.forEach((ex) => {
      ex.sets.forEach((s) => {
        if (s.completed && !s.isWarmup) {
          totalVol += s.weight * s.reps;
          setCnt++;
        }
      });
    });

    const completedWorkout: Workout = {
      ...workout,
      completedAt: workout.completedAt || new Date().toISOString(),
      totalVolumeKg: Math.round(totalVol * 10) / 10,
      completedSetsCount: setCnt
    };

    await dbAdapter.put('workouts', completedWorkout);
    return completedWorkout;
  }

  static async deleteWorkout(id: string): Promise<void> {
    await dbAdapter.delete('workouts', id);
  }

  /**
   * Fetches the most recent workout where a specific exercise was performed
   */
  static async getLastWorkoutForExercise(exerciseId: string): Promise<{
    workoutDate: string;
    workoutName: string;
    exerciseData: WorkoutExercise;
  } | null> {
    const workouts = await this.getAllWorkouts();
    for (const w of workouts) {
      const matchEx = w.exercises.find((ex) => ex.exerciseId === exerciseId);
      if (matchEx && matchEx.sets.some((s) => s.completed)) {
        return {
          workoutDate: w.startedAt,
          workoutName: w.name,
          exerciseData: matchEx
        };
      }
    }
    return null;
  }
}
