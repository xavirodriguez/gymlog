/**
 * Database Adapter - Offline Relational Persistence Layer
 * Implements local storage with IndexedDB (and LocalStorage fallback)
 * providing ACID operations and structured collection storage for
 * routines, workouts, exercises, favorites, and settings.
 */

const DB_NAME = 'exercises_offline_db';
const DB_VERSION = 1;

export interface DBStoreSchema {
  routines: string; // Routine JSONs
  workouts: string; // Workout JSONs
  favorites: string; // Favorite exercise IDs
  custom_exercises: string; // User created exercises
  settings: string; // Preferences
}

class IndexedDBAdapter {
  private db: IDBDatabase | null = null;
  private initPromise: Promise<void> | null = null;

  private async openDB(): Promise<IDBDatabase> {
    if (this.db) return this.db;
    if (this.initPromise) {
      await this.initPromise;
      if (this.db) return this.db;
    }

    this.initPromise = new Promise((resolve, reject) => {
      if (typeof indexedDB === 'undefined') {
        resolve(); // Fallback to LocalStorage mode
        return;
      }

      const request = indexedDB.open(DB_NAME, DB_VERSION);

      request.onupgradeneeded = (event) => {
        const db = request.result;
        if (!db.objectStoreNames.contains('routines')) {
          db.createObjectStore('routines', { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains('workouts')) {
          const workoutStore = db.createObjectStore('workouts', { keyPath: 'id' });
          workoutStore.createIndex('startedAt', 'startedAt', { unique: false });
        }
        if (!db.objectStoreNames.contains('favorites')) {
          db.createObjectStore('favorites', { keyPath: 'exerciseId' });
        }
        if (!db.objectStoreNames.contains('custom_exercises')) {
          db.createObjectStore('custom_exercises', { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains('settings')) {
          db.createObjectStore('settings', { keyPath: 'key' });
        }
      };

      request.onsuccess = () => {
        this.db = request.result;
        resolve();
      };

      request.onerror = (e) => {
        console.warn('IndexedDB failed to open, falling back to LocalStorage', e);
        resolve();
      };
    });

    await this.initPromise;
    return this.db!;
  }

  // --- Generic Store API ---

  async getAll<T>(storeName: keyof DBStoreSchema): Promise<T[]> {
    try {
      const db = await this.openDB();
      if (db) {
        return new Promise((resolve, reject) => {
          const tx = db.transaction(storeName, 'readonly');
          const store = tx.objectStore(storeName);
          const req = store.getAll();
          req.onsuccess = () => resolve(req.result as T[]);
          req.onerror = () => reject(req.error);
        });
      }
    } catch (e) {
      console.warn(`IndexedDB getAll error for ${storeName}`, e);
    }

    // Fallback LocalStorage
    const key = `app_db_${storeName}`;
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    try {
      return JSON.parse(raw);
    } catch {
      return [];
    }
  }

  async getById<T>(storeName: keyof DBStoreSchema, id: string): Promise<T | null> {
    try {
      const db = await this.openDB();
      if (db) {
        return new Promise((resolve, reject) => {
          const tx = db.transaction(storeName, 'readonly');
          const store = tx.objectStore(storeName);
          const req = store.get(id);
          req.onsuccess = () => resolve((req.result as T) || null);
          req.onerror = () => reject(req.error);
        });
      }
    } catch (e) {
      console.warn(`IndexedDB getById error`, e);
    }

    const all = await this.getAll<any>(storeName);
    return all.find((item) => item.id === id || item.key === id || item.exerciseId === id) || null;
  }

  async put<T extends { id?: string; key?: string; exerciseId?: string }>(
    storeName: keyof DBStoreSchema,
    item: T
  ): Promise<T> {
    try {
      const db = await this.openDB();
      if (db) {
        return new Promise((resolve, reject) => {
          const tx = db.transaction(storeName, 'readwrite');
          const store = tx.objectStore(storeName);
          const req = store.put(item);
          req.onsuccess = () => resolve(item);
          req.onerror = () => reject(req.error);
        });
      }
    } catch (e) {
      console.warn(`IndexedDB put error`, e);
    }

    // Fallback
    const key = `app_db_${storeName}`;
    const all = await this.getAll<any>(storeName);
    const itemId = item.id || item.key || item.exerciseId;
    const index = all.findIndex((i) => (i.id || i.key || i.exerciseId) === itemId);
    if (index >= 0) {
      all[index] = item;
    } else {
      all.push(item);
    }
    localStorage.setItem(key, JSON.stringify(all));
    return item;
  }

  async delete(storeName: keyof DBStoreSchema, id: string): Promise<void> {
    try {
      const db = await this.openDB();
      if (db) {
        return new Promise((resolve, reject) => {
          const tx = db.transaction(storeName, 'readwrite');
          const store = tx.objectStore(storeName);
          const req = store.delete(id);
          req.onsuccess = () => resolve();
          req.onerror = () => reject(req.error);
        });
      }
    } catch (e) {
      console.warn(`IndexedDB delete error`, e);
    }

    const key = `app_db_${storeName}`;
    const all = await this.getAll<any>(storeName);
    const filtered = all.filter((i) => (i.id || i.key || i.exerciseId) !== id);
    localStorage.setItem(key, JSON.stringify(filtered));
  }

  async clearStore(storeName: keyof DBStoreSchema): Promise<void> {
    try {
      const db = await this.openDB();
      if (db) {
        return new Promise((resolve, reject) => {
          const tx = db.transaction(storeName, 'readwrite');
          const store = tx.objectStore(storeName);
          const req = store.clear();
          req.onsuccess = () => resolve();
          req.onerror = () => reject(req.error);
        });
      }
    } catch (e) {
      console.warn(`IndexedDB clear error`, e);
    }

    const key = `app_db_${storeName}`;
    localStorage.removeItem(key);
  }
}

export const dbAdapter = new IndexedDBAdapter();
