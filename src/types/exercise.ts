/**
 * Domain model for Exercises
 */

export type MuscleGroup =
  | 'Chest'
  | 'Upper Chest'
  | 'Back'
  | 'Shoulders'
  | 'Biceps'
  | 'Triceps'
  | 'Quadriceps'
  | 'Hamstrings'
  | 'Glutes'
  | 'Calves'
  | 'Abs'
  | 'Forearms'
  | 'Traps'
  | 'Lats'
  | 'Lower Back';

export type EquipmentType =
  | 'Barbell'
  | 'Dumbbell'
  | 'Cable'
  | 'Machine'
  | 'Bodyweight'
  | 'EZ Bar'
  | 'Kettlebell'
  | 'Smith Machine'
  | 'Bands'
  | 'Other';

export type ExerciseCategory =
  | 'Hypertrophy'
  | 'Strength'
  | 'Cardio'
  | 'Calisthenics'
  | 'Olympic Weightlifting'
  | 'Mobility';

export interface Exercise {
  id: string;
  name: string;
  category: ExerciseCategory;
  bodyPart: string;
  equipment: EquipmentType;
  instructions: {
    en: string;
    es?: string;
  };
  muscleGroup: MuscleGroup;
  secondaryMuscles: MuscleGroup[];
  target: string;
  image?: string;
  gifUrl?: string;
  isCustom?: boolean;
  createdAt?: string;
}

export interface ExerciseFilter {
  searchQuery?: string;
  muscleGroup?: MuscleGroup | 'All';
  equipment?: EquipmentType | 'All';
  category?: ExerciseCategory | 'All';
  favoritesOnly?: boolean;
}
