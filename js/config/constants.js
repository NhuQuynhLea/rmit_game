// ============================================
// GAME CONSTANTS
// ============================================

export const GAME_CONFIG = {
  MAX_DAYS: 10,
  MIN_DAYS: 7,
  ECHOES_PER_NIGHT: { min: 2, max: 3 },
};

export const EMOTION_LIMITS = {
  happiness: { min: 0, max: 10 },
  connection: { min: 0, max: 10 },
  anxiety: { min: 0, max: 10 },
};

export const INITIAL_EMOTIONS = {
  happiness: 5,
  connection: 5,
  anxiety: 3,
};

export const MBI_THRESHOLDS = {
  HIGH: 5,
  LOW: -2,
};

export const ENDING_CONDITIONS = {
  HEALING: { mbi: 10 },
  OVERWHELMED: { mbi: -4, anxiety: 10 },
};

export const STORAGE_KEY = 'echoes_game_state';
