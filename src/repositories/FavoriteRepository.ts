/**
 * FavoriteRepository - Manages user favorited exercises
 */
import { dbAdapter } from '../storage/dbAdapter';

interface FavoriteRecord {
  exerciseId: string;
  addedAt: string;
}

export class FavoriteRepository {
  static async getFavorites(): Promise<string[]> {
    const records = await dbAdapter.getAll<FavoriteRecord>('favorites');
    return records.map((r) => r.exerciseId);
  }

  static async isFavorite(exerciseId: string): Promise<boolean> {
    const favs = await this.getFavorites();
    return favs.includes(exerciseId);
  }

  static async toggleFavorite(exerciseId: string): Promise<boolean> {
    const isFav = await this.isFavorite(exerciseId);
    if (isFav) {
      await dbAdapter.delete('favorites', exerciseId);
      return false;
    } else {
      await dbAdapter.put('favorites', {
        exerciseId,
        addedAt: new Date().toISOString()
      });
      return true;
    }
  }
}
