/**
 * Rest Timer Bar & Floating Drawer
 * Shows live gym rest countdown, sound/vibration alerts, +15s, -15s, skip controls
 */
import { Pause, Play, Plus, RotateCcw, Timer, X } from 'lucide-react';
import React from 'react';

interface RestTimerOverlayProps {
  remainingSeconds: number;
  totalSeconds: number;
  isRunning: boolean;
  exerciseName: string;
  progressPercent: number;
  onStop: () => void;
  onAddSeconds: (secs: number) => void;
}

export const RestTimerOverlay: React.FC<RestTimerOverlayProps> = ({
  remainingSeconds,
  totalSeconds,
  isRunning,
  exerciseName,
  progressPercent,
  onStop,
  onAddSeconds
}) => {
  if (remainingSeconds <= 0 && !isRunning) return null;

  const minutes = Math.floor(remainingSeconds / 60);
  const seconds = remainingSeconds % 60;
  const formattedTime = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;

  return (
    <div className="fixed bottom-16 md:bottom-6 right-4 left-4 md:left-auto md:w-96 z-40 bg-[#121212] border border-emerald-500/40 rounded-2xl p-4 shadow-2xl backdrop-blur-lg animate-bounce-in text-white">
      {/* Progress Bar Background */}
      <div className="w-full bg-white/10 h-1.5 rounded-full mb-3 overflow-hidden">
        <div
          className="bg-emerald-500 h-full transition-all duration-1000 ease-linear"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-mono font-bold text-lg border border-emerald-500/30">
            <Timer className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="text-2xl font-black font-mono tracking-tight text-emerald-400">
              {formattedTime}
            </div>
            <div className="text-xs text-white/50 truncate max-w-[140px]">
              Descanso: <span className="text-white font-medium">{exerciseName || 'Siguiente serie'}</span>
            </div>
          </div>
        </div>

        {/* Quick Steppers (+15s / -15s / Skip) */}
        <div className="flex items-center space-x-1.5">
          <button
            onClick={() => onAddSeconds(-15)}
            className="px-2.5 py-1.5 bg-white/10 hover:bg-white/20 text-white rounded-lg text-xs font-bold transition cursor-pointer"
            title="Restar 15 segundos"
          >
            -15s
          </button>
          <button
            onClick={() => onAddSeconds(15)}
            className="px-2.5 py-1.5 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 rounded-lg text-xs font-bold transition cursor-pointer flex items-center border border-emerald-500/30"
            title="Añadir 15 segundos"
          >
            <Plus className="w-3 h-3 mr-0.5" /> 15s
          </button>
          <button
            onClick={onStop}
            className="p-2 bg-rose-500/20 hover:bg-rose-500/30 text-rose-400 border border-rose-500/30 rounded-lg transition cursor-pointer"
            title="Saltar descanso"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
