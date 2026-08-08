/**
 * Dashboard Numerical Stat Widget Card
 */
import React from 'react';

interface StatWidgetProps {
  label: string;
  value: string | number;
  subValue?: string;
  icon: React.ComponentType<{ className?: string }>;
  accentColor?: 'amber' | 'emerald' | 'blue' | 'purple';
}

export const StatWidget: React.FC<StatWidgetProps> = ({
  label,
  value,
  subValue,
  icon: Icon,
  accentColor = 'amber'
}) => {
  const colors = {
    amber: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
    emerald: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
    blue: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
    purple: 'text-purple-400 bg-purple-500/10 border-purple-500/20'
  };

  return (
    <div className="bg-[#121212] border border-white/10 rounded-2xl p-5 shadow-xl flex items-center justify-between">
      <div>
        <span className="text-[10px] font-bold uppercase tracking-widest text-white/40 block mb-1">
          {label}
        </span>
        <div className="text-3xl font-black text-white font-mono tracking-tight">{value}</div>
        {subValue && <p className="text-xs text-white/50 font-medium mt-1">{subValue}</p>}
      </div>

      <div
        className={`w-12 h-12 rounded-xl flex items-center justify-center border ${colors[accentColor]}`}
      >
        <Icon className="w-6 h-6 stroke-[2.5]" />
      </div>
    </div>
  );
};
