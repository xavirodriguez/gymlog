/**
 * BackupService - Export / Import database safely with JSON schema validation
 */
import { dbAdapter } from '../storage/dbAdapter';
import { AppBackupData, BackupValidationResult } from '../types/backup';
import { FavoriteRepository } from './FavoriteRepository';
import { RoutineRepository } from './RoutineRepository';
import { WorkoutRepository } from './WorkoutRepository';

export class BackupService {
  /**
   * Generates complete JSON backup payload
   */
  static async exportData(): Promise<AppBackupData> {
    const routines = await RoutineRepository.getAllRoutines();
    const workouts = await WorkoutRepository.getAllWorkouts();
    const favorites = await FavoriteRepository.getFavorites();
    const customExercises = await dbAdapter.getAll<any>('custom_exercises');
    const settings = await dbAdapter.getAll<any>('settings');

    const settingsObj: any = {};
    settings.forEach((s) => {
      settingsObj[s.key] = s.value;
    });

    return {
      version: 1,
      exportedAt: new Date().toISOString(),
      appName: 'exercises-offline-app',
      routines,
      workouts,
      favorites,
      customExercises,
      settings: settingsObj
    };
  }

  /**
   * Validates structure and integrity of imported JSON
   */
  static validateBackup(data: any): BackupValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    if (!data || typeof data !== 'object') {
      return {
        isValid: false,
        routinesCount: 0,
        workoutsCount: 0,
        favoritesCount: 0,
        errors: ['Invalid file format: Object expected'],
        warnings: []
      };
    }

    if (!data.version || typeof data.version !== 'number') {
      errors.push('Missing or invalid backup version');
    }

    if (!Array.isArray(data.routines)) {
      errors.push('Field "routines" must be an array');
    }

    if (!Array.isArray(data.workouts)) {
      errors.push('Field "workouts" must be an array');
    }

    if (!Array.isArray(data.favorites)) {
      warnings.push('Field "favorites" is missing or invalid; initializing as empty');
    }

    const routinesCount = Array.isArray(data.routines) ? data.routines.length : 0;
    const workoutsCount = Array.isArray(data.workouts) ? data.workouts.length : 0;
    const favoritesCount = Array.isArray(data.favorites) ? data.favorites.length : 0;

    return {
      isValid: errors.length === 0,
      version: data.version,
      routinesCount,
      workoutsCount,
      favoritesCount,
      errors,
      warnings
    };
  }

  /**
   * Imports valid backup data into storage
   */
  static async importData(data: AppBackupData): Promise<void> {
    const validation = this.validateBackup(data);
    if (!validation.isValid) {
      throw new Error(`Backup validation failed: ${validation.errors.join(', ')}`);
    }

    // Clear existing stores
    await dbAdapter.clearStore('routines');
    await dbAdapter.clearStore('workouts');
    await dbAdapter.clearStore('favorites');
    await dbAdapter.clearStore('custom_exercises');

    // Restore routines
    for (const r of data.routines) {
      await dbAdapter.put('routines', r);
    }

    // Restore workouts
    for (const w of data.workouts) {
      await dbAdapter.put('workouts', w);
    }

    // Restore favorites
    for (const f of data.favorites) {
      await dbAdapter.put('favorites', {
        exerciseId: f,
        addedAt: new Date().toISOString()
      });
    }

    // Restore custom exercises
    if (Array.isArray(data.customExercises)) {
      for (const ce of data.customExercises) {
        await dbAdapter.put('custom_exercises', ce);
      }
    }
  }
}
