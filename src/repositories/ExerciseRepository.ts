/**
 * ExerciseRepository - Manages catalog and custom user exercises
 */
import { EXERCISES_DATASET } from '../data/exercisesData';
import { dbAdapter } from '../storage/dbAdapter';
import { Exercise, ExerciseFilter } from '../types/exercise';

export class ExerciseRepository {
  static async getAllExercises(): Promise<Exercise[]> {
    const customExercises = await dbAdapter.getAll<Exercise>('custom_exercises');
    return [...EXERCISES_DATASET, ...customExercises];
  }

  static async getById(id: string): Promise<Exercise | null> {
    const all = await this.getAllExercises();
    return all.find((e) => e.id === id) || null;
  }

  static async filterExercises(
    filter: ExerciseFilter,
    favoriteIds: string[] = []
  ): Promise<Exercise[]> {
    let exercises = await this.getAllExercises();

    if (filter.favoritesOnly) {
      exercises = exercises.filter((e) => favoriteIds.includes(e.id));
    }

    if (filter.searchQuery && filter.searchQuery.trim() !== '') {
      const q = filter.searchQuery.toLowerCase().trim();
      exercises = exercises.filter(
        (e) =>
          e.name.toLowerCase().includes(q) ||
          e.muscleGroup.toLowerCase().includes(q) ||
          e.equipment.toLowerCase().includes(q) ||
          e.target.toLowerCase().includes(q)
      );
    }

    if (filter.muscleGroup && filter.muscleGroup !== 'All') {
      const targetMuscle = filter.muscleGroup.toLowerCase();
      exercises = exercises.filter((e) => e.muscleGroup.toLowerCase() === targetMuscle);
    }

    if (filter.equipment && filter.equipment !== 'All') {
      const targetEq = filter.equipment.toLowerCase();
      exercises = exercises.filter((e) => e.equipment.toLowerCase() === targetEq);
    }

    if (filter.category && filter.category !== 'All') {
      const targetCat = filter.category.toLowerCase();
      exercises = exercises.filter((e) => e.category.toLowerCase() === targetCat);
    }

    return exercises;
  }

  static async createCustomExercise(exercise: Exercise): Promise<Exercise> {
    const created = {
      ...exercise,
      isCustom: true,
      createdAt: new Date().toISOString()
    };
    await dbAdapter.put('custom_exercises', created);
    return created;
  }

  static async deleteCustomExercise(id: string): Promise<void> {
    await dbAdapter.delete('custom_exercises', id);
  }
}
