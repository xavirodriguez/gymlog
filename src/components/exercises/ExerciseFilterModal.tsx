/**
 * Exercise Filter Modal Component
 * Filter options are derived directly from EXERCISES_DATASET so every filter matches real records.
 */
import { Search, SlidersHorizontal, Star, X } from 'lucide-react';
import React from 'react';
import { EXERCISES_DATASET } from '../../data/exercisesData';
import { EquipmentType, ExerciseCategory, ExerciseFilter, MuscleGroup } from '../../types/exercise';

interface ExerciseFilterModalProps {
  filter: ExerciseFilter;
  setFilter: React.Dispatch<React.SetStateAction<ExerciseFilter>>;
  isOpen: boolean;
  onClose: () => void;
}

const MUSCLE_GROUPS: (MuscleGroup | 'All')[] = [
  'All',
  ...Array.from(new Set(EXERCISES_DATASET.map((e) => e.muscleGroup))).sort()
];

const EQUIPMENT_TYPES: (EquipmentType | 'All')[] = [
  'All',
  ...Array.from(new Set(EXERCISES_DATASET.map((e) => e.equipment))).sort()
];

const CATEGORIES: (ExerciseCategory | 'All')[] = [
  'All',
  ...Array.from(new Set(EXERCISES_DATASET.map((e) => e.category))).sort()
];

export const ExerciseFilterModal: React.FC<ExerciseFilterModalProps> = ({
  filter,
  setFilter,
  isOpen,
  onClose
}) => {
  if (!isOpen) return null;

  const resetFilters = () => {
    setFilter({
      searchQuery: '',
      muscleGroup: 'All',
      equipment: 'All',
      category: 'All',
      favoritesOnly: false
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-xl bg-[#121212] border border-white/10 rounded-2xl p-6 shadow-2xl max-h-[90vh] overflow-y-auto space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-white/10">
          <div className="flex items-center space-x-2 text-white font-black text-lg uppercase tracking-tight">
            <SlidersHorizontal className="w-5 h-5 text-emerald-400" />
            <span>Filtros de Búsqueda</span>
          </div>
          <button onClick={onClose} className="p-2 text-white/40 hover:text-white rounded-lg cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Bar */}
        <div>
          <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 block mb-2">
            Buscar por Nombre / Músculo / Equipo
          </label>
          <div className="relative">
            <Search className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40" />
            <input
              type="text"
              value={filter.searchQuery || ''}
              onChange={(e) => setFilter((prev) => ({ ...prev, searchQuery: e.target.value }))}
              placeholder="Ej. bench press, squat, barbell..."
              className="w-full pl-11 pr-4 py-3 bg-black border border-white/20 rounded-xl text-white text-xs placeholder-white/40 focus:outline-none focus:border-emerald-500"
            />
          </div>
        </div>

        {/* Favorites Only Toggle */}
        <div className="flex items-center justify-between p-3.5 bg-black rounded-xl border border-white/10">
          <span className="text-xs font-bold text-white flex items-center uppercase tracking-wider">
            <Star className="w-4 h-4 mr-2 text-emerald-400 fill-emerald-400" /> Solo Ejercicios Favoritos
          </span>
          <button
            onClick={() => setFilter((prev) => ({ ...prev, favoritesOnly: !prev.favoritesOnly }))}
            className={`w-12 h-6 rounded-full transition p-1 cursor-pointer ${
              filter.favoritesOnly ? 'bg-emerald-500' : 'bg-white/10'
            }`}
          >
            <div
              className={`w-4 h-4 rounded-full bg-black transition-transform ${
                filter.favoritesOnly ? 'translate-x-6' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        {/* Category Filter */}
        <div>
          <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 block mb-2">
            Categoría / Zona
          </label>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter((prev) => ({ ...prev, category: cat }))}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition cursor-pointer ${
                  filter.category === cat
                    ? 'bg-emerald-500 text-black font-black'
                    : 'bg-white/5 text-white/60 hover:text-white border border-white/5'
                }`}
              >
                {cat === 'All' ? 'Todas' : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Muscle Group Filter */}
        <div>
          <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 block mb-2">
            Grupo Muscular
          </label>
          <div className="flex flex-wrap gap-2">
            {MUSCLE_GROUPS.map((mg) => (
              <button
                key={mg}
                onClick={() => setFilter((prev) => ({ ...prev, muscleGroup: mg }))}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition cursor-pointer ${
                  filter.muscleGroup === mg
                    ? 'bg-emerald-500 text-black font-black'
                    : 'bg-white/5 text-white/60 hover:text-white border border-white/5'
                }`}
              >
                {mg === 'All' ? 'Todos' : mg}
              </button>
            ))}
          </div>
        </div>

        {/* Equipment Filter */}
        <div>
          <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 block mb-2">
            Equipamiento
          </label>
          <div className="flex flex-wrap gap-2">
            {EQUIPMENT_TYPES.map((eq) => (
              <button
                key={eq}
                onClick={() => setFilter((prev) => ({ ...prev, equipment: eq }))}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition cursor-pointer ${
                  filter.equipment === eq
                    ? 'bg-emerald-500 text-black font-black'
                    : 'bg-white/5 text-white/60 hover:text-white border border-white/5'
                }`}
              >
                {eq === 'All' ? 'Todos' : eq}
              </button>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center space-x-3 pt-4 border-t border-white/10">
          <button
            onClick={resetFilters}
            className="flex-1 py-3 bg-white/5 hover:bg-white/10 text-white font-bold uppercase text-xs tracking-wider rounded-xl transition cursor-pointer"
          >
            Restablecer
          </button>
          <button
            onClick={onClose}
            className="flex-1 py-3 bg-emerald-500 hover:bg-emerald-400 text-black font-black uppercase text-xs tracking-wider rounded-xl transition cursor-pointer"
          >
            Aplicar Filtros
          </button>
        </div>
      </div>
    </div>
  );
};
