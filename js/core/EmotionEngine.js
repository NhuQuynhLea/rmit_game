// ============================================
// EMOTION ENGINE
// Handles all emotion calculations
// ============================================

import { EMOTION_LIMITS } from '../config/constants.js';

export class EmotionEngine {
  /**
   * Calculate MBI (Mental Balance Index)
   * MBI = Happiness + Connection - Anxiety
   */
  static calculateMBI(emotions) {
    return emotions.happiness + emotions.connection - emotions.anxiety;
  }

  /**
   * Apply emotion effects and clamp values
   */
  static applyEffects(current, effects) {
    const newEmotions = { ...current };

    if (effects.happiness !== undefined) {
      newEmotions.happiness += effects.happiness;
    }
    if (effects.connection !== undefined) {
      newEmotions.connection += effects.connection;
    }
    if (effects.anxiety !== undefined) {
      newEmotions.anxiety += effects.anxiety;
    }

    return this.clampEmotions(newEmotions);
  }

  /**
   * Clamp emotions within valid ranges
   */
  static clampEmotions(emotions) {
    return {
      happiness: this.clamp(
        emotions.happiness,
        EMOTION_LIMITS.happiness.min,
        EMOTION_LIMITS.happiness.max
      ),
      connection: this.clamp(
        emotions.connection,
        EMOTION_LIMITS.connection.min,
        EMOTION_LIMITS.connection.max
      ),
      anxiety: this.clamp(
        emotions.anxiety,
        EMOTION_LIMITS.anxiety.min,
        EMOTION_LIMITS.anxiety.max
      ),
    };
  }

  /**
   * Clamp a value between min and max
   */
  static clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  /**
   * Get emotion level description
   */
  static getEmotionLevel(value) {
    if (value <= 3) return 'low';
    if (value <= 7) return 'medium';
    return 'high';
  }

  /**
   * Get MBI category
   */
  static getMBICategory(mbi) {
    if (mbi >= 5) return 'high';
    if (mbi >= -2) return 'medium';
    return 'low';
  }

  /**
   * Get emotion color for UI
   */
  static getEmotionColor(emotion, value) {
    const level = this.getEmotionLevel(value);

    const colors = {
      happiness: {
        low: '#94a3b8',
        medium: '#fbbf24',
        high: '#22c55e',
      },
      connection: {
        low: '#94a3b8',
        medium: '#60a5fa',
        high: '#3b82f6',
      },
      anxiety: {
        low: '#22c55e',
        medium: '#fbbf24',
        high: '#ef4444',
      },
    };

    return colors[emotion][level];
  }
}
