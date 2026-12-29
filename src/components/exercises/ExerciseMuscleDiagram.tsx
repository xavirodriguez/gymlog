/**
 * Muscle Diagram Vector Graphic Component
 * Renders an anatomical muscle highlight vector diagram normalized for dataset muscle names.
 */
import React from 'react';
import { MuscleGroup } from '../../types/exercise';

interface ExerciseMuscleDiagramProps {
  muscleGroup: MuscleGroup;
  secondaryMuscles?: MuscleGroup[];
}

const REGION_ALIASES: Record<string, string[]> = {
  shoulders: ['shoulders', 'deltoids', 'rotator cuff'],
  chest: ['chest', 'pectorals'],
  traps: ['traps', 'trapezius'],
  lats: ['lats', 'latissimus dorsi', 'upper back', 'rhomboids', 'lower back', 'back'],
  biceps: ['biceps'],
  triceps: ['triceps'],
  forearms: ['forearms', 'hands', 'wrists', 'wrist extensors', 'wrist flexors'],
  abs: ['abs', 'abdominals', 'core', 'obliques', 'waist', 'hip flexors'],
  quads: ['quadriceps', 'quads', 'hamstrings', 'glutes', 'upper legs'],
  calves: ['calves', 'soleus', 'ankles', 'ankle stabilizers', 'lower legs']
};

export const ExerciseMuscleDiagram: React.FC<ExerciseMuscleDiagramProps> = ({
  muscleGroup,
  secondaryMuscles = []
}) => {
  const primaryNorm = muscleGroup.toLowerCase().trim();
  const secondaryNorm = secondaryMuscles.map((m) => m.toLowerCase().trim());

  const getMuscleColor = (region: keyof typeof REGION_ALIASES) => {
    const aliases = REGION_ALIASES[region];
    if (aliases.includes(primaryNorm)) return '#f59e0b'; // Primary Amber
    if (secondaryNorm.some((m) => aliases.includes(m))) return '#fbbf24'; // Secondary lighter Amber
    return '#3f3f46'; // Neutral dark zinc
  };

  return (
    <div className="w-full bg-zinc-950/80 border border-zinc-800 rounded-2xl p-4 pb-8 flex items-center justify-center relative overflow-hidden">
      <svg className="w-36 h-48" viewBox="0 0 100 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Head */}
        <circle cx="50" cy="18" r="10" fill="#27272a" stroke="#52525b" strokeWidth="1.5" />

        {/* Shoulders */}
        <ellipse cx="28" cy="38" rx="7" ry="8" fill={getMuscleColor('shoulders')} />
        <ellipse cx="72" cy="38" rx="7" ry="8" fill={getMuscleColor('shoulders')} />

        {/* Chest */}
        <path d="M 35 34 C 42 34, 48 38, 50 44 C 52 38, 58 34, 65 34 C 65 48, 52 52, 50 52 C 48 52, 35 48, 35 34 Z" fill={getMuscleColor('chest')} />

        {/* Back / Traps / Lats */}
        <path d="M 40 30 L 60 30 L 55 42 L 45 42 Z" fill={getMuscleColor('traps')} />
        <path d="M 30 45 Q 22 55 35 70 Q 48 55 50 50 Q 32 50 30 45 Z" fill={getMuscleColor('lats')} />
        <path d="M 70 45 Q 78 55 65 70 Q 52 55 50 50 Q 68 50 70 45 Z" fill={getMuscleColor('lats')} />

        {/* Arms - Biceps & Triceps */}
        <rect x="18" y="46" width="8" height="18" rx="4" fill={getMuscleColor('biceps')} />
        <rect x="74" y="46" width="8" height="18" rx="4" fill={getMuscleColor('biceps')} />
        <rect x="14" y="46" width="5" height="18" rx="2.5" fill={getMuscleColor('triceps')} />
        <rect x="81" y="46" width="5" height="18" rx="2.5" fill={getMuscleColor('triceps')} />

        {/* Forearms */}
        <rect x="16" y="66" width="8" height="20" rx="4" fill={getMuscleColor('forearms')} />
        <rect x="76" y="66" width="8" height="20" rx="4" fill={getMuscleColor('forearms')} />

        {/* Abs / Core */}
        <rect x="42" y="54" width="16" height="22" rx="3" fill={getMuscleColor('abs')} />

        {/* Legs - Quads / Glutes / Hamstrings */}
        <rect x="33" y="80" width="14" height="35" rx="6" fill={getMuscleColor('quads')} />
        <rect x="53" y="80" width="14" height="35" rx="6" fill={getMuscleColor('quads')} />

        {/* Calves */}
        <rect x="35" y="118" width="11" height="28" rx="5" fill={getMuscleColor('calves')} />
        <rect x="54" y="118" width="11" height="28" rx="5" fill={getMuscleColor('calves')} />
      </svg>
      <div className="absolute bottom-2 left-3 right-3 text-center">
        <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wider">
          Músculo Principal: {muscleGroup}
        </span>
      </div>
    </div>
  );
};
