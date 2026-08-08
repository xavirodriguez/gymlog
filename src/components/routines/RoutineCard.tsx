/**
 * Routine Card Component
 */
import { Copy, Dumbbell, Edit3, Play, Trash2 } from 'lucide-react';
import React from 'react';
import { Exercise } from '../../types/exercise';
import { Routine } from '../../types/routine';
import { Badge } from '../common/Badge';

interface RoutineCardProps {
  routine: Routine;
  allExercises: Exercise[];
  onStartWorkout: (routineId: string) => void;
  onEdit: (routine: Routine) => void;
  onDuplicate: (routineId: string) => void;
  onDelete: (routineId: string) => void;
}

export const RoutineCard: React.FC<RoutineCardProps> = ({
  routine,
  allExercises,
  onStartWorkout,
  onEdit,
  onDuplicate,
  onDelete
}) => {
  return (
    <div className="bg-[#121212] border border-white/10 rounded-2xl p-5 flex flex-col justify-between shadow-xl hover:border-emerald-500/40 transition space-y-4">
      <div>
        {/* Title and Category */}
        <div className="flex items-start justify-between">
          <div>
            <Badge variant="amber" className="mb-2">
              {routine.category || 'Rutina'}
            </Badge>
            <h3 className="text-xl font-black uppercase tracking-tight text-white">{routine.name}</h3>
            {routine.description && (
              <p className="text-xs text-white/50 mt-1 font-medium">{routine.description}</p>
            )}
          </div>

          <div className="flex items-center space-x-1">
            <button
              onClick={() => onDuplicate(routine.id)}
              className="p-2 text-white/40 hover:text-emerald-400 hover:bg-white/5 rounded-xl transition cursor-pointer"
              title="Duplicar rutina"
            >
              <Copy className="w-4 h-4" />
            </button>
            <button
              onClick={() => onEdit(routine)}
              className="p-2 text-white/40 hover:text-white hover:bg-white/5 rounded-xl transition cursor-pointer"
              title="Editar rutina"
            >
              <Edit3 className="w-4 h-4" />
            </button>
            {!routine.isSystemDefault && (
              <button
                onClick={() => onDelete(routine.id)}
                className="p-2 text-white/40 hover:text-rose-400 hover:bg-white/5 rounded-xl transition cursor-pointer"
                title="Eliminar rutina"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Exercises Preview List */}
        <div className="mt-4 space-y-2">
          {routine.exercises.slice(0, 5).map((re) => {
            const exerciseObj = allExercises.find((e) => e.id === re.exerciseId);
            return (
              <div
                key={re.id}
                className="flex items-center justify-between text-xs py-2 px-3 bg-[#0a0a0a] rounded-lg border border-white/5"
              >
                <span className="font-bold text-white/80 truncate max-w-[180px]">
                  {exerciseObj?.name || 'Ejercicio'}
                </span>
                <span className="font-mono text-emerald-400 font-semibold">
                  {re.sets} × {re.minReps && re.maxReps ? `${re.minReps}-${re.maxReps}` : '10'}
                </span>
              </div>
            );
          })}
          {routine.exercises.length > 5 && (
            <p className="text-[10px] text-white/40 uppercase tracking-wider font-bold text-center">
              + {routine.exercises.length - 5} ejercicios más
            </p>
          )}
        </div>
      </div>

      {/* Start Routine Button */}
      <button
        onClick={() => onStartWorkout(routine.id)}
        className="w-full py-3 bg-emerald-500 hover:bg-emerald-400 text-black font-black uppercase text-xs tracking-wider rounded-xl flex items-center justify-center space-x-2 shadow-lg shadow-emerald-500/20 transition cursor-pointer"
      >
        <Play className="w-4 h-4 fill-black" />
        <span>INICIAR ENTRENAMIENTO</span>
      </button>
    </div>
  );
};
