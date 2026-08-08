/**
 * Weekly Muscle Group Volume Distribution Progress Bars
 */
import React from 'react';
import { MuscleGroupVolume } from '../../types/statistics';

interface WeeklyVolumeChartProps {
  distribution: MuscleGroupVolume[];
}

export const WeeklyVolumeChart: React.FC<WeeklyVolumeChartProps> = ({ distribution }) => {
  return (
    <div className="bg-[#121212] border border-white/10 rounded-2xl p-5 shadow-xl space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <h3 className="font-black text-white text-base uppercase tracking-tight">Series Semanales por Músculo</h3>
        <span className="text-[10px] uppercase tracking-wider text-white/40 font-bold">Meta: 10 - 20 series/semana</span>
      </div>

      <div className="space-y-3">
        {distribution.map((item) => {
          const maxTarget = item.recommendedSetsMax || 20;
          const percent = Math.min(100, (item.setsThisWeek / maxTarget) * 100);

          return (
            <div key={item.muscleGroup} className="space-y-1">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-white/80 uppercase tracking-wider">{item.muscleGroup}</span>
                <span className="font-mono text-emerald-400">
                  {item.setsThisWeek} series ({item.volumeThisWeekKg} kg)
                </span>
              </div>

              <div className="w-full bg-[#0a0a0a] h-2 rounded-full overflow-hidden border border-white/10">
                <div
                  className={`h-full transition-all duration-500 rounded-full ${
                    item.setsThisWeek >= 10
                      ? 'bg-emerald-500'
                      : item.setsThisWeek > 0
                      ? 'bg-emerald-500/60'
                      : 'bg-white/10'
                  }`}
                  style={{ width: `${Math.max(5, percent)}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
