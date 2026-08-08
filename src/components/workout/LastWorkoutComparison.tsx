/**
 * Last Workout Comparison Card Component
 * Displays what weight & reps were achieved in the previous workout
 */
import { History, TrendingUp } from 'lucide-react';
import React from 'react';
import { WorkoutExercise } from '../../types/workout';

interface LastWorkoutComparisonProps {
  lastExerciseData?: WorkoutExercise;
}

export const LastWorkoutComparison: React.FC<LastWorkoutComparisonProps> = ({
  lastExerciseData
}) => {
  if (!lastExerciseData || !lastExerciseData.sets || lastExerciseData.sets.length === 0) {
    return (
      <div className="bg-zinc-950/60 border border-zinc-800/80 rounded-2xl p-3 text-xs text-zinc-500 font-medium flex items-center space-x-2">
        <History className="w-4 h-4 text-zinc-600" />
        <span>Primera vez realizando este ejercicio. ¡Establece tu marca inicial!</span>
      </div>
    );
  }

  const completedSets = lastExerciseData.sets.filter((s) => s.completed);

  return (
    <div className="bg-[#0d0d0d] border border-white/10 rounded-xl p-3 space-y-2">
      <div className="flex items-center justify-between text-xs font-black uppercase tracking-wider text-emerald-400">
        <span className="flex items-center space-x-1.5">
          <History className="w-3.5 h-3.5" />
          <span>ÚLTIMA VEZ</span>
        </span>
        <span className="text-[10px] text-white/40 font-normal">
          {completedSets.length} series registradas
        </span>
      </div>

      <div className="flex flex-wrap gap-2 text-xs font-mono">
        {completedSets.map((s, idx) => (
          <div
            key={s.id || idx}
            className="px-2.5 py-1 bg-white/5 border border-white/5 rounded text-white/80 flex items-center space-x-1"
          >
            <span className="text-white/40 font-bold">#{s.setNumber}:</span>
            <span className="text-emerald-400 font-bold">{s.weight} kg</span>
            <span className="text-white/30">×</span>
            <span className="text-white font-bold">{s.reps}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
