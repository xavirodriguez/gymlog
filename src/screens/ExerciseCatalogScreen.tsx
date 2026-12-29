/**
 * Exercise Catalog Screen Component - Searchable & Filterable Catalog
 */
import { Filter, Search } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { ExerciseCard } from '../components/exercises/ExerciseCard';
import { ExerciseFilterModal } from '../components/exercises/ExerciseFilterModal';
import { useExercises } from '../hooks/useExercises';
import { Exercise } from '../types/exercise';

const PAGE_SIZE = 24;

interface ExerciseCatalogScreenProps {
  onSelectExercise: (exercise: Exercise) => void;
}

export const ExerciseCatalogScreen: React.FC<ExerciseCatalogScreenProps> = ({
  onSelectExercise
}) => {
  const { exercises, favoriteIds, filter, setFilter, toggleFavorite, loading } = useExercises();
  const [isFilterModalOpen, setIsFilterModalOpen] = useState<boolean>(false);
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [filter]);

  const visibleExercises = exercises.slice(0, visibleCount);
  const hasMore = visibleCount < exercises.length;

  return (
    <div className="space-y-6 pb-20 md:pb-8">
      {/* Header & Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black uppercase tracking-tight text-white">Catálogo de Ejercicios</h1>
          <p className="text-xs text-white/50">
            Explora {exercises.length} ejercicios con técnica paso a paso y mapas musculares.
          </p>
        </div>

        {/* Quick Search and Filter Button */}
        <div className="flex items-center space-x-2">
          <div className="relative flex-1 md:w-72">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
            <input
              type="text"
              value={filter.searchQuery || ''}
              onChange={(e) => setFilter((prev) => ({ ...prev, searchQuery: e.target.value }))}
              placeholder="Buscar ejercicio..."
              className="w-full pl-9 pr-3 py-2 bg-[#121212] border border-white/10 rounded-xl text-white text-xs placeholder-white/40 focus:outline-none focus:border-emerald-500"
            />
          </div>

          <button
            onClick={() => setIsFilterModalOpen(true)}
            className="p-2.5 bg-[#121212] hover:bg-white/5 text-emerald-400 border border-white/10 hover:border-emerald-500/40 rounded-xl transition flex items-center space-x-1.5 text-xs font-bold uppercase tracking-wider cursor-pointer"
          >
            <Filter className="w-4 h-4" />
            <span className="hidden sm:inline">Filtros</span>
          </button>
        </div>
      </div>

      {/* Grid of Exercises */}
      {loading ? (
        <div className="py-20 text-center text-white/40 text-xs uppercase tracking-wider font-bold">Cargando ejercicios...</div>
      ) : exercises.length === 0 ? (
        <div className="py-20 text-center bg-[#121212] border border-white/10 rounded-2xl p-8 space-y-3">
          <p className="text-white font-bold text-base uppercase">No se encontraron ejercicios</p>
          <p className="text-xs text-white/50">Prueba ajustando los filtros de búsqueda o eliminando restricciones.</p>
          <button
            onClick={() =>
              setFilter({
                searchQuery: '',
                muscleGroup: 'All',
                equipment: 'All',
                category: 'All',
                favoritesOnly: false
              })
            }
            className="px-5 py-2.5 bg-emerald-500 text-black font-black text-xs uppercase tracking-wider rounded-xl cursor-pointer"
          >
            Limpiar Filtros
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {visibleExercises.map((exercise) => (
              <ExerciseCard
                key={exercise.id}
                exercise={exercise}
                isFavorite={favoriteIds.includes(exercise.id)}
                onToggleFavorite={(id, e) => {
                  e.stopPropagation();
                  toggleFavorite(id);
                }}
                onClick={onSelectExercise}
              />
            ))}
          </div>

          {hasMore && (
            <div className="flex flex-col items-center space-y-2 pt-4">
              <p className="text-[11px] text-white/40 font-mono">
                Mostrando {visibleExercises.length} de {exercises.length} ejercicios
              </p>
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                className="px-6 py-3 bg-[#121212] hover:bg-white/5 text-emerald-400 border border-emerald-500/30 font-black uppercase text-xs tracking-wider rounded-xl transition cursor-pointer"
              >
                Cargar más ejercicios ({Math.min(PAGE_SIZE, exercises.length - visibleCount)})
              </button>
            </div>
          )}
        </>
      )}

      {/* Filter Modal */}
      <ExerciseFilterModal
        filter={filter}
        setFilter={setFilter}
        isOpen={isFilterModalOpen}
        onClose={() => setIsFilterModalOpen(false)}
      />
    </div>
  );
};
