/**
 * Active Workout Execution Screen - In-Gym Logging Engine
 */
import { CheckCheck, Clock, Plus, StopCircle, Trophy, X } from 'lucide-react';
import React, { useState } from 'react';
import { PRCelebrationModal } from '../components/common/PRCelebrationModal';
import { RestTimerOverlay } from '../components/common/RestTimerOverlay';
import { WorkoutExerciseCard } from '../components/workout/WorkoutExerciseCard';
import { useRestTimer } from '../hooks/useRestTimer';
import { Exercise } from '../types/exercise';
import { WorkoutExercise, WorkoutSet } from '../types/workout';

interface ActiveWorkoutScreenProps {
  activeWorkout: any;
  elapsedSeconds: number;
  lastWorkoutMap: Record<string, WorkoutExercise>;
  prCelebration: any;
  setPrCelebration: (val: any) => void;
  allExercises: Exercise[];
  onUpdateSet: (exIdx: number, setIdx: number, updates: Partial<WorkoutSet>) => void;
  onCompleteSet: (exIdx: number, setIdx: number, onRest: any) => void;
  onAddSet: (exIdx: number) => void;
  onRemoveSet: (exIdx: number, setIdx: number) => void;
  onRemoveExercise: (exIdx: number) => void;
  onAddExercise: (exercise: Exercise) => void;
  onFinishWorkout: () => void;
  onCancelWorkout: () => void;
}

export const ActiveWorkoutScreen: React.FC<ActiveWorkoutScreenProps> = ({
  activeWorkout,
  elapsedSeconds,
  lastWorkoutMap,
  prCelebration,
  setPrCelebration,
  allExercises,
  onUpdateSet,
  onCompleteSet,
  onAddSet,
  onRemoveSet,
  onRemoveExercise,
  onAddExercise,
  onFinishWorkout,
  onCancelWorkout
}) => {
  const [isAddExerciseModalOpen, setIsAddExerciseModalOpen] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');

  const restTimer = useRestTimer();

  if (!activeWorkout) return null;

  const formatElapsed = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const handleCompleteSetWithRest = (exIdx: number, setIdx: number) => {
    onCompleteSet(exIdx, setIdx, (restSecs: number, exName: string) => {
      restTimer.startTimer(restSecs, exName);
    });
  };

  const filteredExercisesToAdd = allExercises.filter((e) =>
    e.name.toLowerCase().includes(searchQuery.toLowerCase().trim())
  );

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-32">
      {/* Top Header Bar with Live Stopwatch */}
      <div className="sticky top-16 z-30 bg-[#121212] backdrop-blur border-b border-white/10 py-3.5 px-6 flex items-center justify-between rounded-xl shadow-2xl">
        <div className="flex items-center space-x-3">
          <div className="w-3 h-3 rounded-full bg-emerald-500 animate-ping" />
          <div>
            <span className="text-[10px] uppercase tracking-widest text-emerald-400 font-bold block">
              Session Active
            </span>
            <h1 className="text-xl font-black uppercase tracking-tight text-white line-clamp-1">
              {activeWorkout.name}
            </h1>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <div className="hidden sm:flex flex-col items-end">
            <span className="text-[10px] uppercase text-white/40 font-bold">Tiempo</span>
            <span className="text-xl font-mono text-emerald-400 font-bold">{formatElapsed(elapsedSeconds)}</span>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={onCancelWorkout}
              className="px-3 py-2 bg-white/5 hover:bg-white/10 text-rose-400 border border-white/10 rounded-lg text-xs font-bold uppercase transition cursor-pointer"
            >
              Cancelar
            </button>
            <button
              onClick={onFinishWorkout}
              className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-black font-black uppercase text-xs tracking-wider rounded-lg flex items-center space-x-1.5 shadow-lg shadow-emerald-500/20 transition cursor-pointer"
            >
              <CheckCheck className="w-4 h-4 stroke-[3]" />
              <span>FINALIZAR</span>
            </button>
          </div>
        </div>
      </div>

      {/* Exercises List in Workout */}
      {activeWorkout.exercises.length === 0 ? (
        <div className="py-20 text-center bg-[#121212] border border-white/10 rounded-2xl p-8 space-y-3">
          <p className="text-white font-bold uppercase">Tu sesión está vacía</p>
          <p className="text-xs text-white/50">Añade tu primer ejercicio para comenzar a registrar series.</p>
          <button
            onClick={() => setIsAddExerciseModalOpen(true)}
            className="px-5 py-2.5 bg-emerald-500 text-black font-black uppercase text-xs tracking-wider rounded-lg cursor-pointer"
          >
            + Añadir Ejercicio
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {activeWorkout.exercises.map((we: WorkoutExercise, exIdx: number) => {
            const exerciseDef = allExercises.find((e) => e.id === we.exerciseId);
            const lastData = lastWorkoutMap[we.exerciseId];

            return (
              <WorkoutExerciseCard
                key={we.id || exIdx}
                exerciseIndex={exIdx}
                workoutExercise={we}
                exerciseDef={exerciseDef}
                lastExerciseData={lastData}
                onUpdateSet={(sIdx, updates) => onUpdateSet(exIdx, sIdx, updates)}
                onCompleteSet={(sIdx) => handleCompleteSetWithRest(exIdx, sIdx)}
                onAddSet={() => onAddSet(exIdx)}
                onRemoveSet={(sIdx) => onRemoveSet(exIdx, sIdx)}
                onRemoveExercise={() => onRemoveExercise(exIdx)}
              />
            );
          })}
        </div>
      )}

      {/* Add Exercise Floating Button */}
      <button
        onClick={() => setIsAddExerciseModalOpen(true)}
        className="w-full py-4 bg-white/5 hover:bg-white/10 text-white border border-white/10 font-bold uppercase text-xs tracking-wider rounded-2xl flex items-center justify-center space-x-2 transition cursor-pointer"
      >
        <Plus className="w-4 h-4 stroke-[3]" />
        <span>Añadir Ejercicio</span>
      </button>

      {/* Rest Timer Overlay */}
      <RestTimerOverlay
        remainingSeconds={restTimer.remainingSeconds}
        totalSeconds={restTimer.totalSeconds}
        isRunning={restTimer.isRunning}
        exerciseName={restTimer.exerciseName}
        progressPercent={restTimer.progressPercent}
        onStop={restTimer.stopTimer}
        onAddSeconds={restTimer.addSeconds}
      />

      {/* PR Celebration Modal Overlay */}
      {prCelebration && (
        <PRCelebrationModal
          isOpen={prCelebration.show}
          onClose={() => setPrCelebration(null)}
          exerciseName={prCelebration.exerciseName}
          weight={prCelebration.weight}
          reps={prCelebration.reps}
          prType={prCelebration.prType}
        />
      )}

      {/* Add Exercise Modal */}
      {isAddExerciseModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-xl bg-[#121212] border border-white/10 rounded-2xl p-6 shadow-2xl max-h-[85vh] flex flex-col space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <h3 className="text-lg font-black uppercase text-white">Seleccionar Ejercicio</h3>
              <button
                onClick={() => setIsAddExerciseModalOpen(false)}
                className="p-1.5 text-white/40 hover:text-white rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar ejercicio por nombre..."
              className="w-full px-4 py-2.5 bg-black border border-white/20 rounded-xl text-white text-xs placeholder-white/40 focus:outline-none focus:border-emerald-500"
            />

            <div className="overflow-y-auto space-y-2 flex-1 pr-1">
              {filteredExercisesToAdd.map((e) => (
                <div
                  key={e.id}
                  onClick={() => {
                    onAddExercise(e);
                    setIsAddExerciseModalOpen(false);
                  }}
                  className="p-3 bg-black hover:bg-white/5 border border-white/10 rounded-xl flex items-center justify-between cursor-pointer transition"
                >
                  <div>
                    <h4 className="font-bold text-white text-sm uppercase">{e.name}</h4>
                    <p className="text-xs text-white/50">
                      {e.muscleGroup} • {e.equipment}
                    </p>
                  </div>
                  <span className="text-emerald-400 text-xs font-bold uppercase">+ Seleccionar</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
