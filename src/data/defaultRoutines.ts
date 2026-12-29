/**
 * Default Starter Routines mapped to valid hasaneyldrm/exercises-dataset IDs
 */
import { Routine } from '../types/routine';

export const LEGACY_ROUTINE_EXERCISE_ID_MAP: Record<string, string> = {
  chest_bench_press_barbell: '0025',
  chest_incline_dumbbell_press: '0314',
  shoulders_overhead_press_barbell: '0091',
  shoulders_dumbbell_lateral_raise: '0334',
  triceps_rope_pushdown_cable: '0200',
  back_deadlift_barbell: '0032',
  back_lat_pulldown_wide: '2330',
  back_chest_supported_dumbbell_row: '0327',
  shoulders_face_pull_cable: '0203',
  biceps_incline_dumbbell_curl: '0318',
  legs_back_squat_barbell: '0043',
  legs_romanian_deadlift_barbell: '0085',
  legs_leg_press_machine: '0739',
  legs_standing_calf_raise: '1372'
};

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
        exerciseId: '0025',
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
        exerciseId: '0314',
        order: 2,
        sets: 3,
        minReps: 8,
        maxReps: 12,
        targetRir: 1,
        restSeconds: 120
      },
      {
        id: 're_ppl_p3',
        exerciseId: '0091',
        order: 3,
        sets: 3,
        minReps: 8,
        maxReps: 10,
        targetRir: 1,
        restSeconds: 120
      },
      {
        id: 're_ppl_p4',
        exerciseId: '0334',
        order: 4,
        sets: 4,
        minReps: 12,
        maxReps: 15,
        targetRir: 1,
        restSeconds: 90
      },
      {
        id: 're_ppl_p5',
        exerciseId: '0200',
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
        exerciseId: '0032',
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
        exerciseId: '2330',
        order: 2,
        sets: 3,
        minReps: 8,
        maxReps: 12,
        targetRir: 1,
        restSeconds: 120
      },
      {
        id: 're_ppl_pl3',
        exerciseId: '0327',
        order: 3,
        sets: 3,
        minReps: 10,
        maxReps: 12,
        targetRir: 1,
        restSeconds: 90
      },
      {
        id: 're_ppl_pl4',
        exerciseId: '0203',
        order: 4,
        sets: 3,
        minReps: 15,
        maxReps: 20,
        targetRir: 1,
        restSeconds: 90
      },
      {
        id: 're_ppl_pl5',
        exerciseId: '0318',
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
        exerciseId: '0043',
        order: 1,
        sets: 4,
        minReps: 6,
        maxReps: 8,
        targetRir: 2,
        restSeconds: 180
      },
      {
        id: 're_ppl_l2',
        exerciseId: '0085',
        order: 2,
        sets: 3,
        minReps: 8,
        maxReps: 10,
        targetRir: 2,
        restSeconds: 150
      },
      {
        id: 're_ppl_l3',
        exerciseId: '0739',
        order: 3,
        sets: 3,
        minReps: 10,
        maxReps: 12,
        targetRir: 1,
        restSeconds: 120
      },
      {
        id: 're_ppl_l4',
        exerciseId: '1372',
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
