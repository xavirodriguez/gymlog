/**
 * RoutineRepository - Manages workout routines with system defaults seed
 */
import { DEFAULT_ROUTINES, LEGACY_ROUTINE_EXERCISE_ID_MAP } from '../data/defaultRoutines';
import { dbAdapter } from '../storage/dbAdapter';
import { Routine } from '../types/routine';

export class RoutineRepository {
  static async getAllRoutines(): Promise<Routine[]> {
    const userRoutines = await dbAdapter.getAll<Routine>('routines');
    if (userRoutines.length === 0) {
      // Seed default routines into database
      for (const defRoutine of DEFAULT_ROUTINES) {
        await dbAdapter.put('routines', defRoutine);
      }
      return DEFAULT_ROUTINES;
    }

    // Migrate any previously seeded routines that still hold legacy slug IDs
    const migrated: Routine[] = [];
    for (const routine of userRoutines) {
      let changed = false;
      const exercises = routine.exercises.map((re) => {
        const mapped = LEGACY_ROUTINE_EXERCISE_ID_MAP[re.exerciseId];
        if (mapped) {
          changed = true;
          return { ...re, exerciseId: mapped };
        }
        return re;
      });
      if (changed) {
        const updated = { ...routine, exercises, updatedAt: new Date().toISOString() };
        await dbAdapter.put('routines', updated);
        migrated.push(updated);
      } else {
        migrated.push(routine);
      }
    }
    return migrated;
  }

  static async getById(id: string): Promise<Routine | null> {
    const routines = await this.getAllRoutines();
    return routines.find((r) => r.id === id) || null;
  }

  static async saveRoutine(routine: Routine): Promise<Routine> {
    const updated: Routine = {
      ...routine,
      updatedAt: new Date().toISOString()
    };
    await dbAdapter.put('routines', updated);
    return updated;
  }

  static async deleteRoutine(id: string): Promise<void> {
    await dbAdapter.delete('routines', id);
  }

  static async duplicateRoutine(id: string): Promise<Routine | null> {
    const original = await this.getById(id);
    if (!original) return null;

    const newRoutine: Routine = {
      ...original,
      id: `routine_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
      name: `${original.name} (Copy)`,
      isSystemDefault: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    await this.saveRoutine(newRoutine);
    return newRoutine;
  }
}
