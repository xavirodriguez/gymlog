/**
 * Backup / Export JSON schema and validation model
 */
import { Routine } from './routine';
import { Workout } from './workout';

export interface AppBackupData {
  version: number;
  exportedAt: string;
  appName: string;
  routines: Routine[];
  workouts: Workout[];
  favorites: string[]; // exercise IDs
  customExercises?: any[];
  settings?: {
    weightUnit?: 'kg' | 'lbs';
    defaultRestSeconds?: number;
    soundEnabled?: boolean;
    vibrationEnabled?: boolean;
    keepScreenOn?: boolean;
    theme?: 'dark' | 'light' | 'gym';
  };
}

export interface BackupValidationResult {
  isValid: boolean;
  version?: number;
  routinesCount: number;
  workoutsCount: number;
  favoritesCount: number;
  errors: string[];
  warnings: string[];
}
