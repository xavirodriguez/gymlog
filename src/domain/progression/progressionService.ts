/**
 * Progression Service - Implements Double Progression and Training Recommendations
 */
import { WorkoutRepository } from '../../repositories/WorkoutRepository';
import { Exercise } from '../../types/exercise';
import { RoutineExercise } from '../../types/routine';
import { ProgressionSuggestion } from '../../types/statistics';

export class ProgressionService {
  /**
   * Calculates progression recommendation based on previous workout performance
   */
  static async getProgressionSuggestion(
    routineExercise: RoutineExercise,
    exercise: Exercise
  ): Promise<ProgressionSuggestion | null> {
    const lastWorkout = await WorkoutRepository.getLastWorkoutForExercise(
      routineExercise.exerciseId
    );

    if (!lastWorkout) return null;

    const workingSets = lastWorkout.exerciseData.sets.filter(
      (s) => s.completed && !s.isWarmup
    );

    if (workingSets.length === 0) return null;

    const minReps = routineExercise.minReps || 8;
    const maxReps = routineExercise.maxReps || 12;
    const lastWeight = workingSets[0].weight;

    // Check if user hit max reps across ALL working sets
    const allHitMax = workingSets.every((s) => s.reps >= maxReps);
    // Check if user struggled below min reps in any set
    const fellShort = workingSets.some((s) => s.reps < minReps);

    const isLowerBody =
      exercise.bodyPart === 'Quadriceps' ||
      exercise.bodyPart === 'Hamstrings' ||
      exercise.bodyPart === 'Glutes';

    const isBarbell = exercise.equipment === 'Barbell' || exercise.equipment === 'Smith Machine';

    let increment = isBarbell ? (isLowerBody ? 5 : 2.5) : 2.5;

    if (allHitMax) {
      return {
        exerciseId: exercise.id,
        exerciseName: exercise.name,
        currentWeight: lastWeight,
        suggestedWeight: lastWeight + increment,
        incrementKg: increment,
        reason: `You hit max reps (${maxReps}) across all sets last workout! Time to increase weight by +${increment} kg.`,
        targetRepsRange: `${minReps}–${maxReps}`
      };
    } else if (fellShort) {
      return {
        exerciseId: exercise.id,
        exerciseName: exercise.name,
        currentWeight: lastWeight,
        suggestedWeight: lastWeight,
        incrementKg: 0,
        reason: `Last time you scored below target min reps (${minReps}). Keep weight at ${lastWeight} kg and build rep strength.`,
        targetRepsRange: `${minReps}–${maxReps}`
      };
    } else {
      return {
        exerciseId: exercise.id,
        exerciseName: exercise.name,
        currentWeight: lastWeight,
        suggestedWeight: lastWeight,
        incrementKg: 0,
        reason: `Solid progress! Aim for +1 extra rep per set at ${lastWeight} kg before increasing weight.`,
        targetRepsRange: `${minReps}–${maxReps}`
      };
    }
  }

  /**
   * Calculates Estimated 1RM using Epley formula
   */
  static calculate1RM(weight: number, reps: number): number {
    if (reps <= 0 || weight <= 0) return 0;
    if (reps === 1) return weight;
    return Math.round(weight * (1 + reps / 30) * 10) / 10;
  }
}
