/**
 * Badge & Pill Component
 */
import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'amber' | 'emerald' | 'blue' | 'purple' | 'zinc' | 'red';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ children, variant = 'zinc', className = '' }) => {
  const styles = {
    amber: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
    emerald: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
    blue: 'bg-blue-500/10 text-blue-400 border-blue-500/30',
    purple: 'bg-purple-500/10 text-purple-400 border-purple-500/30',
    zinc: 'bg-white/10 text-white/70 border-white/10',
    red: 'bg-rose-500/10 text-rose-400 border-rose-500/30'
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider border ${styles[variant]} ${className}`}
    >
      {children}
    </span>
  );
};
