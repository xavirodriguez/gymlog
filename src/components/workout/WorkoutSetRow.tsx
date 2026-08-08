/**
 * WorkoutSetRow Component - Gym set logger with large touch controls
 */
import { Check, Flame, Minus, Plus, Trash2 } from 'lucide-react';
import React from 'react';
import { WorkoutSet } from '../../types/workout';

interface WorkoutSetRowProps {
  set: WorkoutSet;
  previousSet?: { weight: number; reps: number };
  onUpdate: (updates: Partial<WorkoutSet>) => void;
  onComplete: () => void;
  onRemove: () => void;
}

export const WorkoutSetRow: React.FC<WorkoutSetRowProps> = ({
  set,
  previousSet,
  onUpdate,
  onComplete,
  onRemove
}) => {
  return (
    <div
      className={`grid grid-cols-12 items-center gap-2 py-2.5 px-3 rounded-lg border transition-all ${
        set.completed
          ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-100'
          : set.isWarmup
          ? 'bg-white/5 border-white/5 text-white/40'
          : 'bg-[#121212] border-white/10 text-white'
      }`}
    >
      {/* Set Number & Warmup Badge */}
      <div className="col-span-2 flex items-center space-x-1">
        <button
          onClick={() => onUpdate({ isWarmup: !set.isWarmup })}
          className={`px-2 py-1 rounded text-xs font-black font-mono cursor-pointer transition ${
            set.isWarmup
              ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40'
              : 'bg-white/10 text-white/80 hover:bg-white/20'
          }`}
          title="Tocar para marcar como serie de calentamiento"
        >
          {set.isWarmup ? 'W' : `#${set.setNumber}`}
        </button>
      </div>

      {/* Previous Workout Comparison hint */}
      <div className="col-span-2 text-center text-xs font-mono text-white/40 italic hidden sm:block">
        {previousSet ? `${previousSet.weight} × ${previousSet.reps}` : '—'}
      </div>

      {/* Weight Input with Steppers */}
      <div className="col-span-4 sm:col-span-3 flex items-center space-x-1">
        <button
          onClick={() => onUpdate({ weight: Math.max(0, Math.round((set.weight - 2.5) * 10) / 10) })}
          className="p-1.5 bg-white/5 hover:bg-white/10 text-white/70 rounded cursor-pointer"
        >
          <Minus className="w-3.5 h-3.5" />
        </button>
        <input
          type="number"
          step="0.5"
          value={set.weight}
          onChange={(e) => onUpdate({ weight: Number(e.target.value) })}
          className="w-full bg-black border border-white/20 rounded py-1.5 text-center font-mono font-bold text-white text-base focus:outline-none focus:border-emerald-500"
        />
        <button
          onClick={() => onUpdate({ weight: Math.round((set.weight + 2.5) * 10) / 10 })}
          className="p-1.5 bg-white/5 hover:bg-white/10 text-white/70 rounded cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Reps Input with Steppers */}
      <div className="col-span-4 sm:col-span-3 flex items-center space-x-1">
        <button
          onClick={() => onUpdate({ reps: Math.max(0, set.reps - 1) })}
          className="p-1.5 bg-white/5 hover:bg-white/10 text-white/70 rounded cursor-pointer"
        >
          <Minus className="w-3.5 h-3.5" />
        </button>
        <input
          type="number"
          value={set.reps}
          onChange={(e) => onUpdate({ reps: Number(e.target.value) })}
          className="w-full bg-black border border-white/20 rounded py-1.5 text-center font-mono font-bold text-white text-base focus:outline-none focus:border-emerald-500"
        />
        <button
          onClick={() => onUpdate({ reps: set.reps + 1 })}
          className="p-1.5 bg-white/5 hover:bg-white/10 text-white/70 rounded cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Checkbox Complete Button */}
      <div className="col-span-2 sm:col-span-2 flex items-center justify-end space-x-1">
        <button
          onClick={onComplete}
          className={`w-10 h-10 rounded-lg flex items-center justify-center font-black uppercase text-xs transition-all cursor-pointer ${
            set.completed
              ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/20'
              : 'bg-white/10 hover:bg-white/20 text-white/60 border border-white/10'
          }`}
        >
          <Check className="w-5 h-5 stroke-[3]" />
        </button>
      </div>
    </div>
  );
};
