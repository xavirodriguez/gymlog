/**
 * Custom hook for Exercise Catalog searching, filtering, and favorites management
 */
import { useCallback, useEffect, useState } from 'react';
import { ExerciseRepository } from '../repositories/ExerciseRepository';
import { FavoriteRepository } from '../repositories/FavoriteRepository';
import { Exercise, ExerciseFilter } from '../types/exercise';

export function useExercises(initialFilter?: ExerciseFilter) {
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [filter, setFilter] = useState<ExerciseFilter>(
    initialFilter || {
      searchQuery: '',
      muscleGroup: 'All',
      equipment: 'All',
      category: 'All',
      favoritesOnly: false
    }
  );
  const [loading, setLoading] = useState<boolean>(true);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const favs = await FavoriteRepository.getFavorites();
      setFavoriteIds(favs);
      const filtered = await ExerciseRepository.filterExercises(filter, favs);
      setExercises(filtered);
    } catch (e) {
      console.error('Error loading exercises', e);
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const toggleFavorite = async (exerciseId: string) => {
    const isNowFav = await FavoriteRepository.toggleFavorite(exerciseId);
    setFavoriteIds((prev) =>
      isNowFav ? [...prev, exerciseId] : prev.filter((id) => id !== exerciseId)
    );
    loadData();
  };

  return {
    exercises,
    favoriteIds,
    filter,
    setFilter,
    loading,
    refresh: loadData,
    toggleFavorite
  };
}
