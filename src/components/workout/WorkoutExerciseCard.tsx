/**
 * WorkoutExerciseCard - Container for exercise sets in active workout execution mode
 */
import { Dumbbell, Plus, Trash2 } from 'lucide-react';
import React from 'react';
import { Exercise } from '../../types/exercise';
import { WorkoutExercise, WorkoutSet } from '../../types/workout';
import { LastWorkoutComparison } from './LastWorkoutComparison';
import { WorkoutSetRow } from './WorkoutSetRow';

interface WorkoutExerciseCardProps {
  exerciseIndex: number;
  workoutExercise: WorkoutExercise;
  exerciseDef?: Exercise;
  lastExerciseData?: WorkoutExercise;
  onUpdateSet: (setIndex: number, updates: Partial<WorkoutSet>) => void;
  onCompleteSet: (setIndex: number) => void;
  onAddSet: () => void;
  onRemoveSet: (setIndex: number) => void;
  onRemoveExercise: () => void;
}

export const WorkoutExerciseCard: React.FC<WorkoutExerciseCardProps> = ({
  exerciseIndex,
  workoutExercise,
  exerciseDef,
  lastExerciseData,
  onUpdateSet,
  onCompleteSet,
  onAddSet,
  onRemoveSet,
  onRemoveExercise
}) => {
  return (
    <div className="bg-[#121212] border border-white/10 rounded-2xl p-5 space-y-4 shadow-xl">
      {/* Exercise Title & Actions */}
      <div className="flex items-start justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center font-bold">
            <Dumbbell className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-xl font-black uppercase tracking-tight text-white">
              {exerciseIndex + 1}. {exerciseDef?.name || 'Ejercicio'}
            </h3>
            <p className="text-xs text-white/50 font-medium">
              {exerciseDef?.muscleGroup} • {exerciseDef?.equipment}
            </p>
          </div>
        </div>

        <button
          onClick={onRemoveExercise}
          className="p-2 text-white/40 hover:text-rose-400 hover:bg-white/5 rounded-xl transition cursor-pointer"
          title="Quitar ejercicio del entrenamiento"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      {/* Last Workout Performance Comparison */}
      <LastWorkoutComparison lastExerciseData={lastExerciseData} />

      {/* Set Header Labels */}
      <div className="grid grid-cols-12 text-[10px] font-extrabold uppercase tracking-widest text-white/40 px-3">
        <span className="col-span-2">Serie</span>
        <span className="col-span-2 hidden sm:block text-center">Anterior</span>
        <span className="col-span-4 sm:col-span-3 text-center">Peso (kg)</span>
        <span className="col-span-4 sm:col-span-3 text-center">Reps</span>
        <span className="col-span-2 text-right">Log</span>
      </div>

      {/* Sets List */}
      <div className="space-y-2">
        {workoutExercise.sets.map((s, sIdx) => {
          const prevSet = lastExerciseData?.sets?.[sIdx];
          return (
            <WorkoutSetRow
              key={s.id || sIdx}
              set={s}
              previousSet={prevSet ? { weight: prevSet.weight, reps: prevSet.reps } : undefined}
              onUpdate={(updates) => onUpdateSet(sIdx, updates)}
              onComplete={() => onCompleteSet(sIdx)}
              onRemove={() => onRemoveSet(sIdx)}
            />
          );
        })}
      </div>

      {/* Add Set Button */}
      <button
        onClick={onAddSet}
        className="w-full py-2.5 bg-white/5 hover:bg-white/10 text-emerald-400 border border-dashed border-white/10 hover:border-emerald-500/40 font-bold uppercase text-xs tracking-wider rounded-xl flex items-center justify-center space-x-1.5 transition cursor-pointer"
      >
        <Plus className="w-4 h-4" />
        <span>Añadir Serie</span>
      </button>
    </div>
  );
};
