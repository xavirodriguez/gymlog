/**
 * Routine domain models
 */

export interface RoutineExercise {
  id: string;
  exerciseId: string;
  order: number;
  sets: number;
  minReps?: number;
  maxReps?: number;
  targetWeight?: number;
  targetRir?: number; // Reps In Reserve (0-5)
  restSeconds: number;
  notes?: string;
}

export interface Routine {
  id: string;
  name: string;
  description?: string;
  category?: 'Push/Pull/Legs' | 'Upper/Lower' | 'Full Body' | 'Custom';
  exercises: RoutineExercise[];
  createdAt: string;
  updatedAt: string;
  isSystemDefault?: boolean;
}
