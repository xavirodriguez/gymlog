/**
 * Default Starter Routines for Beginners, Intermediates, and Advanced Lifters
 */
import { Routine } from '../types/routine';

export const DEFAULT_ROUTINES: Routine[] = [
  {
    id: 'default_push_a',
    name: 'PUSH A (Chest, Shoulders, Triceps)',
    description: 'Hypertrophy focused Push workout targeting chest, anterior/lateral delts, and triceps.',
    category: 'Push/Pull/Legs',
    isSystemDefault: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    exercises: [
      {
        id: 're_ppl_p1',
        exerciseId: 'chest_bench_press_barbell',
        order: 1,
        sets: 3,
        minReps: 6,
        maxReps: 8,
        targetRir: 2,
        restSeconds: 180,
        notes: 'Focus on explosive press and controlled 3s eccentric.'
      },
      {
        id: 're_ppl_p2',
        exerciseId: 'chest_incline_dumbbell_press',
        order: 2,
        sets: 3,
        minReps: 8,
        maxReps: 12,
        targetRir: 1,
        restSeconds: 120
      },
      {
        id: 're_ppl_p3',
        exerciseId: 'shoulders_overhead_press_barbell',
        order: 3,
        sets: 3,
        minReps: 8,
        maxReps: 10,
        targetRir: 1,
        restSeconds: 120
      },
      {
        id: 're_ppl_p4',
        exerciseId: 'shoulders_dumbbell_lateral_raise',
        order: 4,
        sets: 4,
        minReps: 12,
        maxReps: 15,
        targetRir: 1,
        restSeconds: 90
      },
      {
        id: 're_ppl_p5',
        exerciseId: 'triceps_rope_pushdown_cable',
        order: 5,
        sets: 3,
        minReps: 10,
        maxReps: 12,
        targetRir: 1,
        restSeconds: 90
      }
    ]
  },
  {
    id: 'default_pull_a',
    name: 'PULL A (Back, Lats, Biceps)',
    description: 'Comprehensive Pull routine for back width, thickness, and arm strength.',
    category: 'Push/Pull/Legs',
    isSystemDefault: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    exercises: [
      {
        id: 're_ppl_pl1',
        exerciseId: 'back_deadlift_barbell',
        order: 1,
        sets: 3,
        minReps: 5,
        maxReps: 5,
        targetRir: 2,
        restSeconds: 210,
        notes: 'Heavy compound deadlifts. Keep spine neutral.'
      },
      {
        id: 're_ppl_pl2',
        exerciseId: 'back_lat_pulldown_wide',
        order: 2,
        sets: 3,
        minReps: 8,
        maxReps: 12,
        targetRir: 1,
        restSeconds: 120
      },
      {
        id: 're_ppl_pl3',
        exerciseId: 'back_chest_supported_dumbbell_row',
        order: 3,
        sets: 3,
        minReps: 10,
        maxReps: 12,
        targetRir: 1,
        restSeconds: 90
      },
      {
        id: 're_ppl_pl4',
        exerciseId: 'shoulders_face_pull_cable',
        order: 4,
        sets: 3,
        minReps: 15,
        maxReps: 20,
        targetRir: 1,
        restSeconds: 90
      },
      {
        id: 're_ppl_pl5',
        exerciseId: 'biceps_incline_dumbbell_curl',
        order: 5,
        sets: 3,
        minReps: 10,
        maxReps: 12,
        targetRir: 1,
        restSeconds: 90
      }
    ]
  },
  {
    id: 'default_legs_a',
    name: 'LEGS A (Quads, Hamstrings, Glutes)',
    description: 'Leg day focusing on heavy Squats and RDLs for lower body growth.',
    category: 'Push/Pull/Legs',
    isSystemDefault: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    exercises: [
      {
        id: 're_ppl_l1',
        exerciseId: 'legs_back_squat_barbell',
        order: 1,
        sets: 4,
        minReps: 6,
        maxReps: 8,
        targetRir: 2,
        restSeconds: 180
      },
      {
        id: 're_ppl_l2',
        exerciseId: 'legs_romanian_deadlift_barbell',
        order: 2,
        sets: 3,
        minReps: 8,
        maxReps: 10,
        targetRir: 2,
        restSeconds: 150
      },
      {
        id: 're_ppl_l3',
        exerciseId: 'legs_leg_press_machine',
        order: 3,
        sets: 3,
        minReps: 10,
        maxReps: 12,
        targetRir: 1,
        restSeconds: 120
      },
      {
        id: 're_ppl_l4',
        exerciseId: 'legs_standing_calf_raise',
        order: 4,
        sets: 4,
        minReps: 12,
        maxReps: 15,
        targetRir: 0,
        restSeconds: 90
      }
    ]
  }
];
