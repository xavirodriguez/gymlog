/**
 * Routines Management Screen
 */
import { Dumbbell, Plus } from 'lucide-react';
import React, { useState } from 'react';
import { RoutineCard } from '../components/routines/RoutineCard';
import { RoutineEditorModal } from '../components/routines/RoutineEditorModal';
import { useRoutines } from '../hooks/useRoutines';
import { Exercise } from '../types/exercise';
import { Routine } from '../types/routine';

interface RoutinesScreenProps {
  allExercises: Exercise[];
  onStartWorkout: (routineId: string) => void;
}

export const RoutinesScreen: React.FC<RoutinesScreenProps> = ({
  allExercises,
  onStartWorkout
}) => {
  const { routines, saveRoutine, deleteRoutine, duplicateRoutine, loading } = useRoutines();
  const [editingRoutine, setEditingRoutine] = useState<Routine | null>(null);
  const [isEditorOpen, setIsEditorOpen] = useState<boolean>(false);

  const handleOpenNew = () => {
    setEditingRoutine(null);
    setIsEditorOpen(true);
  };

  const handleOpenEdit = (routine: Routine) => {
    setEditingRoutine(routine);
    setIsEditorOpen(true);
  };

  return (
    <div className="space-y-6 pb-20 md:pb-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black uppercase tracking-tight text-white">Mis Rutinas de Entrenamiento</h1>
          <p className="text-xs text-white/50">
            Plantillas personalizadas para ejecutar tus sesiones en el gimnasio de forma sistemática.
          </p>
        </div>

        <button
          onClick={handleOpenNew}
          className="px-5 py-3 bg-emerald-500 hover:bg-emerald-400 text-black font-black uppercase text-xs tracking-wider rounded-xl flex items-center justify-center space-x-2 shadow-lg shadow-emerald-500/20 transition cursor-pointer"
        >
          <Plus className="w-4 h-4 stroke-[3]" />
          <span>CREAR RUTINA PERSONALIZADA</span>
        </button>
      </div>

      {loading ? (
        <div className="py-20 text-center text-white/40 text-xs uppercase tracking-wider font-bold">Cargando rutinas...</div>
      ) : routines.length === 0 ? (
        <div className="py-20 text-center bg-[#121212] border border-white/10 rounded-2xl p-8 space-y-3">
          <Dumbbell className="w-12 h-12 text-white/20 mx-auto" />
          <p className="text-white font-bold uppercase">No tienes rutinas creadas</p>
          <button
            onClick={handleOpenNew}
            className="px-5 py-2.5 bg-emerald-500 text-black font-black uppercase text-xs tracking-wider rounded-xl cursor-pointer"
          >
            Crear tu Primera Rutina
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {routines.map((routine) => (
            <RoutineCard
              key={routine.id}
              routine={routine}
              allExercises={allExercises}
              onStartWorkout={onStartWorkout}
              onEdit={handleOpenEdit}
              onDuplicate={duplicateRoutine}
              onDelete={deleteRoutine}
            />
          ))}
        </div>
      )}

      {/* Routine Editor Modal */}
      <RoutineEditorModal
        routine={editingRoutine}
        allExercises={allExercises}
        isOpen={isEditorOpen}
        onClose={() => setIsEditorOpen(false)}
        onSave={saveRoutine}
      />
    </div>
  );
};
