/**
 * Muscle Diagram Vector Graphic Component
 * Renders an anatomical muscle highlight vector diagram
 */
import React from 'react';
import { MuscleGroup } from '../../types/exercise';

interface ExerciseMuscleDiagramProps {
  muscleGroup: MuscleGroup;
  secondaryMuscles?: MuscleGroup[];
}

export const ExerciseMuscleDiagram: React.FC<ExerciseMuscleDiagramProps> = ({
  muscleGroup,
  secondaryMuscles = []
}) => {
  const getMuscleColor = (muscle: MuscleGroup) => {
    if (muscle === muscleGroup) return '#f59e0b'; // Primary Amber
    if (secondaryMuscles.includes(muscle)) return '#fbbf24'; // Secondary lighter Amber
    return '#3f3f46'; // Neutral dark zinc
  };

  return (
    <div className="w-full bg-zinc-950/80 border border-zinc-800 rounded-2xl p-4 flex items-center justify-center relative overflow-hidden">
      <svg className="w-36 h-48" viewBox="0 0 100 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Head */}
        <circle cx="50" cy="18" r="10" fill="#27272a" stroke="#52525b" strokeWidth="1.5" />

        {/* Shoulders */}
        <ellipse cx="28" cy="38" rx="7" ry="8" fill={getMuscleColor('Shoulders')} />
        <ellipse cx="72" cy="38" rx="7" ry="8" fill={getMuscleColor('Shoulders')} />

        {/* Chest */}
        <path d="M 35 34 C 42 34, 48 38, 50 44 C 52 38, 58 34, 65 34 C 65 48, 52 52, 50 52 C 48 52, 35 48, 35 34 Z" fill={getMuscleColor('Chest')} />

        {/* Back / Traps / Lats */}
        <path d="M 40 30 L 60 30 L 55 42 L 45 42 Z" fill={getMuscleColor('Traps')} />
        <path d="M 30 45 Q 22 55 35 70 Q 48 55 50 50 Q 32 50 30 45 Z" fill={getMuscleColor('Lats')} />
        <path d="M 70 45 Q 78 55 65 70 Q 52 55 50 50 Q 68 50 70 45 Z" fill={getMuscleColor('Lats')} />

        {/* Arms - Biceps & Triceps */}
        <rect x="18" y="46" width="8" height="18" rx="4" fill={getMuscleColor('Biceps')} />
        <rect x="74" y="46" width="8" height="18" rx="4" fill={getMuscleColor('Biceps')} />
        <rect x="14" y="46" width="5" height="18" rx="2.5" fill={getMuscleColor('Triceps')} />
        <rect x="81" y="46" width="5" height="18" rx="2.5" fill={getMuscleColor('Triceps')} />

        {/* Forearms */}
        <rect x="16" y="66" width="8" height="20" rx="4" fill={getMuscleColor('Forearms')} />
        <rect x="76" y="66" width="8" height="20" rx="4" fill={getMuscleColor('Forearms')} />

        {/* Abs / Core */}
        <rect x="42" y="54" width="16" height="22" rx="3" fill={getMuscleColor('Abs')} />

        {/* Legs - Quads / Glutes / Hamstrings */}
        <rect x="33" y="80" width="14" height="35" rx="6" fill={getMuscleColor('Quadriceps')} />
        <rect x="53" y="80" width="14" height="35" rx="6" fill={getMuscleColor('Quadriceps')} />

        {/* Calves */}
        <rect x="35" y="118" width="11" height="28" rx="5" fill={getMuscleColor('Calves')} />
        <rect x="54" y="118" width="11" height="28" rx="5" fill={getMuscleColor('Calves')} />
      </svg>
      <div className="absolute bottom-2 left-3 right-3 text-center">
        <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wider">
          Músculo Principal: {muscleGroup}
        </span>
      </div>
    </div>
  );
};
