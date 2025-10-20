// ============================================
// EVENT SELECTOR
// Selects events based on MBI-weighted probabilities
// ============================================

import { EVENTS } from '../config/events.js';
import { EmotionEngine } from './EmotionEngine.js';

export class EventSelector {
  /**
   * Select a random event based on current MBI
   */
  static selectEvent(emotions, excludeIds = []) {
    const mbi = EmotionEngine.calculateMBI(emotions);
    const mbiCategory = EmotionEngine.getMBICategory(mbi);

    // Filter out already used events
    const availableEvents = EVENTS.filter(
      (event) => !excludeIds.includes(event.id)
    );

    // If all events used, reset pool
    if (availableEvents.length === 0) {
      return this.selectEvent(emotions, []);
    }

    // Build weighted array
    const weightedEvents = [];

    availableEvents.forEach((event) => {
      const weight = event.weight[mbiCategory];
      for (let i = 0; i < weight; i++) {
        weightedEvents.push(event);
      }
    });

    // Select random event from weighted array
    const randomIndex = Math.floor(Math.random() * weightedEvents.length);
    return weightedEvents[randomIndex];
  }

  /**
   * Check if an action is available based on requirements
   */
  static isActionAvailable(action, emotions) {
    if (!action.requirements) return true;

    const { minHappiness, minConnection, maxAnxiety } = action.requirements;

    if (minHappiness !== undefined && emotions.happiness < minHappiness) {
      return false;
    }
    if (minConnection !== undefined && emotions.connection < minConnection) {
      return false;
    }
    if (maxAnxiety !== undefined && emotions.anxiety > maxAnxiety) {
      return false;
    }

    return true;
  }

  /**
   * Get available actions for an event
   */
  static getAvailableActions(event, emotions) {
    return event.actions.filter((action) =>
      this.isActionAvailable(action, emotions)
    );
  }
}
