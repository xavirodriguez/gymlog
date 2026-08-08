/**
 * Workout execution domain models
 */

export interface WorkoutSet {
  id: string;
  setNumber: number;
  weight: number;      // In kg (or lbs)
  reps: number;
  rir?: number;        // Reps In Reserve
  rpe?: number;        // Rate of Perceived Exertion (6-10)
  isWarmup: boolean;
  isFailure?: boolean;
  completed: boolean;
  timestamp: string;
  isPR?: boolean;       // Personal Record achieved in this set
  prType?: 'WEIGHT' | 'REPS' | 'VOLUME' | 'ONE_RM';
}

export interface WorkoutExercise {
  id: string;
  exerciseId: string;
  order: number;
  sets: WorkoutSet[];
  targetRestSeconds?: number;
  notes?: string;
}

export interface Workout {
  id: string;
  routineId?: string;
  routineName?: string;
  name: string;
  startedAt: string;
  completedAt?: string;
  durationSeconds?: number;
  exercises: WorkoutExercise[];
  notes?: string;
  totalVolumeKg?: number;
  completedSetsCount?: number;
}
