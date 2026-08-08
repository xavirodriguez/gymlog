/**
 * Routine Editor Modal Component
 * Full interactive routine builder and editor
 */
import { ArrowDown, ArrowUp, Plus, Trash2, X } from 'lucide-react';
import React, { useState } from 'react';
import { Exercise } from '../../types/exercise';
import { Routine, RoutineExercise } from '../../types/routine';

interface RoutineEditorModalProps {
  routine: Routine | null;
  allExercises: Exercise[];
  isOpen: boolean;
  onClose: () => void;
  onSave: (routine: Routine) => void;
}

export const RoutineEditorModal: React.FC<RoutineEditorModalProps> = ({
  routine,
  allExercises,
  isOpen,
  onClose,
  onSave
}) => {
  if (!isOpen) return null;

  const [name, setName] = useState<string>(routine?.name || 'Nueva Rutina');
  const [description, setDescription] = useState<string>(routine?.description || '');
  const [category, setCategory] = useState<any>(routine?.category || 'Custom');
  const [exercises, setExercises] = useState<RoutineExercise[]>(routine?.exercises || []);
  const [isSelectExerciseOpen, setIsSelectExerciseOpen] = useState<boolean>(false);

  const handleSave = () => {
    if (!name.trim()) return;

    const updatedRoutine: Routine = {
      id: routine?.id || `routine_${Date.now()}`,
      name: name.trim(),
      description: description.trim(),
      category,
      exercises: exercises.map((ex, idx) => ({ ...ex, order: idx + 1 })),
      createdAt: routine?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    onSave(updatedRoutine);
    onClose();
  };

  const addExercise = (exerciseId: string) => {
    const newEx: RoutineExercise = {
      id: `re_${Date.now()}_${exercises.length}`,
      exerciseId,
      order: exercises.length + 1,
      sets: 3,
      minReps: 8,
      maxReps: 12,
      restSeconds: 90
    };
    setExercises([...exercises, newEx]);
    setIsSelectExerciseOpen(false);
  };

  const removeExercise = (index: number) => {
    setExercises(exercises.filter((_, idx) => idx !== index));
  };

  const moveExercise = (index: number, direction: 'up' | 'down') => {
    if (
      (direction === 'up' && index === 0) ||
      (direction === 'down' && index === exercises.length - 1)
    ) {
      return;
    }
    const newArr = [...exercises];
    const targetIdx = direction === 'up' ? index - 1 : index + 1;
    const temp = newArr[index];
    newArr[index] = newArr[targetIdx];
    newArr[targetIdx] = temp;
    setExercises(newArr);
  };

  const updateExerciseField = (index: number, field: keyof RoutineExercise, value: any) => {
    const newArr = [...exercises];
    newArr[index] = { ...newArr[index], [field]: value };
    setExercises(newArr);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-3xl bg-[#121212] border border-white/10 rounded-2xl p-6 shadow-2xl max-h-[90vh] overflow-y-auto space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-white/10">
          <h3 className="text-xl font-black uppercase tracking-tight text-white">
            {routine ? 'Editar Rutina' : 'Crear Nueva Rutina'}
          </h3>
          <button onClick={onClose} className="p-2 text-white/40 hover:text-white rounded-lg cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Basic Routine Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 block mb-1.5">
              Nombre de la Rutina
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ej. Push A (Pecho / Hombro / Tríceps)"
              className="w-full px-4 py-2.5 bg-black border border-white/20 rounded-xl text-white font-bold text-xs focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 block mb-1.5">
              Categoría
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as any)}
              className="w-full px-4 py-2.5 bg-black border border-white/20 rounded-xl text-white text-xs focus:outline-none focus:border-emerald-500"
            >
              <option value="Push/Pull/Legs">Push / Pull / Legs</option>
              <option value="Upper/Lower">Upper / Lower</option>
              <option value="Full Body">Full Body</option>
              <option value="Custom">Personalizada</option>
            </select>
          </div>
        </div>

        <div>
          <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 block mb-1.5">
            Descripción / Notas de la Rutina
          </label>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Objetivo, enfoque de hipertrofia, RIR objetivo..."
            className="w-full px-4 py-2.5 bg-black border border-white/20 rounded-xl text-white text-xs focus:outline-none focus:border-emerald-500"
          />
        </div>

        {/* Exercises List in Builder */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-xs font-black uppercase tracking-wider text-emerald-400">
              Ejercicios ({exercises.length})
            </h4>
            <button
              onClick={() => setIsSelectExerciseOpen(true)}
              className="px-3 py-1.5 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center space-x-1 hover:bg-emerald-500/30 transition cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Añadir Ejercicio</span>
            </button>
          </div>

          <div className="space-y-3">
            {exercises.map((re, idx) => {
              const exerciseObj = allExercises.find((e) => e.id === re.exerciseId);
              return (
                <div
                  key={re.id}
                  className="bg-black border border-white/10 rounded-xl p-4 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-black uppercase tracking-tight text-white text-sm">
                      {idx + 1}. {exerciseObj?.name || 'Ejercicio'}
                    </span>

                    <div className="flex items-center space-x-1">
                      <button
                        onClick={() => moveExercise(idx, 'up')}
                        disabled={idx === 0}
                        className="p-1.5 text-white/40 hover:text-white disabled:opacity-30 cursor-pointer"
                      >
                        <ArrowUp className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => moveExercise(idx, 'down')}
                        disabled={idx === exercises.length - 1}
                        className="p-1.5 text-white/40 hover:text-white disabled:opacity-30 cursor-pointer"
                      >
                        <ArrowDown className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => removeExercise(idx)}
                        className="p-1.5 text-rose-400 hover:text-rose-300 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Config Inputs: Sets, Min Reps, Max Reps, Rest */}
                  <div className="grid grid-cols-4 gap-2 text-xs">
                    <div>
                      <span className="text-white/40 text-[10px] uppercase font-bold block mb-1">Series</span>
                      <input
                        type="number"
                        value={re.sets}
                        onChange={(e) => updateExerciseField(idx, 'sets', Number(e.target.value))}
                        className="w-full bg-[#121212] border border-white/10 rounded-lg py-1.5 text-center text-white font-mono font-bold"
                      />
                    </div>
                    <div>
                      <span className="text-white/40 text-[10px] uppercase font-bold block mb-1">Reps Min</span>
                      <input
                        type="number"
                        value={re.minReps || 8}
                        onChange={(e) => updateExerciseField(idx, 'minReps', Number(e.target.value))}
                        className="w-full bg-[#121212] border border-white/10 rounded-lg py-1.5 text-center text-white font-mono font-bold"
                      />
                    </div>
                    <div>
                      <span className="text-white/40 text-[10px] uppercase font-bold block mb-1">Reps Max</span>
                      <input
                        type="number"
                        value={re.maxReps || 12}
                        onChange={(e) => updateExerciseField(idx, 'maxReps', Number(e.target.value))}
                        className="w-full bg-[#121212] border border-white/10 rounded-lg py-1.5 text-center text-white font-mono font-bold"
                      />
                    </div>
                    <div>
                      <span className="text-white/40 text-[10px] uppercase font-bold block mb-1">Descanso (s)</span>
                      <input
                        type="number"
                        value={re.restSeconds}
                        onChange={(e) => updateExerciseField(idx, 'restSeconds', Number(e.target.value))}
                        className="w-full bg-[#121212] border border-white/10 rounded-lg py-1.5 text-center text-white font-mono font-bold"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Exercise Selection Overlay */}
        {isSelectExerciseOpen && (
          <div className="p-4 bg-black border border-emerald-500/30 rounded-xl space-y-3">
            <h5 className="font-black uppercase tracking-wider text-emerald-400 text-xs">Seleccionar Ejercicio del Catálogo</h5>
            <div className="max-h-48 overflow-y-auto space-y-1">
              {allExercises.map((e) => (
                <button
                  key={e.id}
                  onClick={() => addExercise(e.id)}
                  className="w-full text-left px-3 py-2 bg-[#121212] hover:bg-white/5 text-white rounded-xl text-xs font-bold uppercase flex justify-between cursor-pointer"
                >
                  <span>{e.name}</span>
                  <span className="text-emerald-400">{e.muscleGroup}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center space-x-3 pt-4 border-t border-white/10">
          <button
            onClick={onClose}
            className="flex-1 py-3 bg-white/5 hover:bg-white/10 text-white font-bold uppercase text-xs tracking-wider rounded-xl transition cursor-pointer"
          >
            Cancelar
          </button>
          <button
            onClick={handleSave}
            className="flex-1 py-3 bg-emerald-500 hover:bg-emerald-400 text-black font-black uppercase text-xs tracking-wider rounded-xl transition cursor-pointer"
          >
            Guardar Rutina
          </button>
        </div>
      </div>
    </div>
  );
};
