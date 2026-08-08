/**
 * Domain model for Exercises
 */

export type MuscleGroup = string;
export type EquipmentType = string;
export type ExerciseCategory = string;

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
  attribution?: string;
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
