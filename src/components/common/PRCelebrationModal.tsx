/**
 * PR Celebration Modal - Fires confetti and displays personal record achievements
 */
import confetti from 'canvas-confetti';
import { Flame, Trophy, X } from 'lucide-react';
import React, { useEffect } from 'react';

interface PRCelebrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  exerciseName: string;
  weight: number;
  reps: number;
  prType: string;
}

export const PRCelebrationModal: React.FC<PRCelebrationModalProps> = ({
  isOpen,
  onClose,
  exerciseName,
  weight,
  reps,
  prType
}) => {
  useEffect(() => {
    if (isOpen) {
      // Fire celebratory confetti!
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (e) {
        // Fallback
      }
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in">
      <div className="w-full max-w-md bg-[#121212] border border-emerald-500/80 rounded-3xl p-6 text-center shadow-2xl relative overflow-hidden">
        {/* Glow backdrop */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-48 bg-emerald-500/20 blur-3xl rounded-full -z-10 pointer-events-none" />

        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-white/40 hover:text-white rounded-full bg-white/5 hover:bg-white/10 transition cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="w-20 h-20 bg-emerald-500/20 border-2 border-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4 text-emerald-400 shadow-lg shadow-emerald-500/30 animate-bounce">
          <Flame className="w-10 h-10 stroke-[2.5]" />
        </div>

        <span className="inline-block px-3 py-1 rounded-full text-xs font-black bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 uppercase tracking-widest mb-2">
          🔥 NUEVO RÉCORD PERSONAL
        </span>

        <h2 className="text-2xl font-black uppercase tracking-tight text-white mb-1">{exerciseName}</h2>

        <div className="my-6 bg-[#0a0a0a] border border-white/10 rounded-2xl p-4 flex items-center justify-center space-x-4">
          <div className="text-center">
            <span className="text-xs text-white/40 block uppercase font-bold">Peso</span>
            <span className="text-3xl font-black text-emerald-400 font-mono">{weight} kg</span>
          </div>
          <span className="text-2xl text-white/20 font-black">×</span>
          <div className="text-center">
            <span className="text-xs text-white/40 block uppercase font-bold">Reps</span>
            <span className="text-3xl font-black text-emerald-400 font-mono">{reps}</span>
          </div>
        </div>

        <p className="text-sm text-white/70 mb-6">
          ¡Excelente trabajo! Has superado tus marcas anteriores en este ejercicio.
        </p>

        <button
          onClick={onClose}
          className="w-full py-3.5 bg-emerald-500 hover:bg-emerald-400 text-black font-black uppercase text-sm tracking-wider rounded-xl shadow-lg shadow-emerald-500/20 transition cursor-pointer"
        >
          ¡CONTINUAR ENTRENANDO!
        </button>
      </div>
    </div>
  );
};
