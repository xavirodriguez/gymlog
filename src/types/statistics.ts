/**
 * Statistics and Personal Records models
 */
import { MuscleGroup } from './exercise';

export interface PersonalRecord {
  exerciseId: string;
  exerciseName: string;
  maxWeight: number;            // Max weight ever lifted (kg)
  maxWeightReps: number;        // Reps done at max weight
  maxReps: number;              // Max reps done in a single set
  maxRepsWeight: number;        // Weight for max reps
  bestEstimated1RM: number;     // Highest calculated 1RM using Epley formula
  bestVolumeSet: number;        // Weight * Reps max
  achievedAt: string;
}

export interface ExerciseStats {
  exerciseId: string;
  totalSets: number;
  totalReps: number;
  totalVolumeKg: number;
  personalRecord?: PersonalRecord;
  history: {
    workoutId: string;
    date: string;
    sets: { weight: number; reps: number; isWarmup: boolean }[];
    estimated1RM: number;
    maxWeight: number;
  }[];
}

export interface MuscleGroupVolume {
  muscleGroup: MuscleGroup;
  setsThisWeek: number;
  volumeThisWeekKg: number;
  recommendedSetsMin: number;
  recommendedSetsMax: number;
}

export interface OverallStats {
  totalWorkouts: number;
  totalSetsLogged: number;
  totalVolumeKg: number;
  totalTimeMinutes: number;
  weeklyFrequency: number;
  currentStreakDays: number;
  muscleDistribution: MuscleGroupVolume[];
}

export interface ProgressionSuggestion {
  exerciseId: string;
  exerciseName: string;
  currentWeight: number;
  suggestedWeight: number;
  incrementKg: number;
  reason: string;
  targetRepsRange: string;
}
