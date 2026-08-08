/**
 * Custom hook for Routine management
 */
import { useCallback, useEffect, useState } from 'react';
import { RoutineRepository } from '../repositories/RoutineRepository';
import { Routine } from '../types/routine';

export function useRoutines() {
  const [routines, setRoutines] = useState<Routine[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const loadRoutines = useCallback(async () => {
    setLoading(true);
    try {
      const data = await RoutineRepository.getAllRoutines();
      setRoutines(data);
    } catch (e) {
      console.error('Failed to load routines', e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadRoutines();
  }, [loadRoutines]);

  const saveRoutine = async (routine: Routine) => {
    await RoutineRepository.saveRoutine(routine);
    await loadRoutines();
  };

  const deleteRoutine = async (id: string) => {
    await RoutineRepository.deleteRoutine(id);
    await loadRoutines();
  };

  const duplicateRoutine = async (id: string) => {
    await RoutineRepository.duplicateRoutine(id);
    await loadRoutines();
  };

  return {
    routines,
    loading,
    refreshRoutines: loadRoutines,
    saveRoutine,
    deleteRoutine,
    duplicateRoutine
  };
}
