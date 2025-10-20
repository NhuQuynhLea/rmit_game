// ============================================
// LOCAL STORAGE UTILITIES
// ============================================

import { STORAGE_KEY } from '../config/constants.js';

export class StorageManager {
  /**
   * Save game state to localStorage
   */
  static saveState(stateJSON) {
    try {
      localStorage.setItem(STORAGE_KEY, stateJSON);
    } catch (error) {
      console.error('Failed to save game state:', error);
    }
  }

  /**
   * Load game state from localStorage
   */
  static loadState() {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch (error) {
      console.error('Failed to load game state:', error);
      return null;
    }
  }

  /**
   * Clear saved game state
   */
  static clearState() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.error('Failed to clear game state:', error);
    }
  }

  /**
   * Check if saved state exists
   */
  static hasSavedState() {
    return this.loadState() !== null;
  }
}
