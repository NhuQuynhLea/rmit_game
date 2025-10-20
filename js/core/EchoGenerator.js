// ============================================
// ECHO GENERATOR
// Generates echoes based on daily emotion tags
// ============================================

import { ECHO_TEMPLATES } from '../config/echoes.js';
import { GAME_CONFIG } from '../config/constants.js';

export class EchoGenerator {
  /**
   * Generate 2-3 echoes based on collected tags
   */
  static generateEchoes(dailyTags) {
    if (dailyTags.length === 0) {
      // Fallback: generate random echoes
      return this.getRandomEchoes(GAME_CONFIG.ECHOES_PER_NIGHT.min);
    }

    // Count tag frequencies
    const tagCounts = this.countTags(dailyTags);
    
    // Determine number of echoes (2-3)
    const numEchoes = Math.min(
      Math.max(GAME_CONFIG.ECHOES_PER_NIGHT.min, dailyTags.length),
      GAME_CONFIG.ECHOES_PER_NIGHT.max
    );

    // Select echoes based on tag distribution
    const selectedEchoes = [];
    const usedIds = new Set();

    // Sort tags by frequency
    const sortedTags = Object.entries(tagCounts)
      .sort(([, a], [, b]) => b - a)
      .map(([tag]) => tag);

    // Generate echoes for most frequent tags
    for (const tag of sortedTags) {
      if (selectedEchoes.length >= numEchoes) break;

      const echo = this.getRandomEchoForTag(tag, usedIds);
      if (echo) {
        selectedEchoes.push(echo);
        usedIds.add(echo.id);
      }
    }

    // Fill remaining slots with random echoes if needed
    while (selectedEchoes.length < GAME_CONFIG.ECHOES_PER_NIGHT.min) {
      const echo = this.getRandomEcho(usedIds);
      if (echo) {
        selectedEchoes.push(echo);
        usedIds.add(echo.id);
      } else {
        break; // No more unique echoes available
      }
    }

    return selectedEchoes;
  }

  /**
   * Count occurrences of each tag
   */
  static countTags(tags) {
    const counts = {
      happiness: 0,
      connection: 0,
      anxiety: 0,
    };

    tags.forEach((tag) => {
      counts[tag]++;
    });

    return counts;
  }

  /**
   * Get a random echo for a specific tag
   */
  static getRandomEchoForTag(tag, excludeIds) {
    const matchingEchoes = ECHO_TEMPLATES.filter(
      (echo) => echo.tag === tag && !excludeIds.has(echo.id)
    );

    if (matchingEchoes.length === 0) return null;

    const randomIndex = Math.floor(Math.random() * matchingEchoes.length);
    return matchingEchoes[randomIndex];
  }

  /**
   * Get a random echo from any tag
   */
  static getRandomEcho(excludeIds) {
    const availableEchoes = ECHO_TEMPLATES.filter(
      (echo) => !excludeIds.has(echo.id)
    );

    if (availableEchoes.length === 0) return null;

    const randomIndex = Math.floor(Math.random() * availableEchoes.length);
    return availableEchoes[randomIndex];
  }

  /**
   * Get N random echoes
   */
  static getRandomEchoes(count) {
    const shuffled = [...ECHO_TEMPLATES].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, count);
  }

  /**
   * Get a random fact card for a tag
   */
  static getFactCardForTags(tags) {
    if (tags.length === 0) return 'anxiety'; // Default

    // Get most frequent tag
    const tagCounts = this.countTags(tags);
    const mostFrequentTag = Object.entries(tagCounts)
      .sort(([, a], [, b]) => b - a)[0][0];

    return mostFrequentTag;
  }
}
