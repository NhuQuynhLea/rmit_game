// ============================================
// GAME STATE MANAGER
// Central state management for the game
// ============================================

import { INITIAL_EMOTIONS, GAME_CONFIG } from '../config/constants.js';
import { EmotionEngine } from './EmotionEngine.js';
import { EventSelector } from './EventSelector.js';
import { EchoGenerator } from './EchoGenerator.js';
import { ENDINGS } from '../config/endings.js';

export class GameStateManager {
  constructor(initialState) {
    this.state = this.createInitialState(initialState);
  }

  /**
   * Create initial game state
   */
  createInitialState(overrides = {}) {
    return {
      phase: 'welcome',
      currentDay: 1,
      maxDays: GAME_CONFIG.MAX_DAYS,
      emotions: { ...INITIAL_EMOTIONS },
      dailyTags: [],
      dayLogs: [],
      currentEvent: undefined,
      currentEchoes: undefined,
      endingType: undefined,
      ...overrides,
    };
  }

  /**
   * Get current state
   */
  getState() {
    return { ...this.state };
  }

  /**
   * Get current MBI
   */
  getMBI() {
    return EmotionEngine.calculateMBI(this.state.emotions);
  }

  /**
   * Start a new day
   */
  startMorning() {
    this.state.phase = 'morning';
    this.state.dailyTags = [];

    // Select event based on current MBI
    const usedEventIds = this.state.dayLogs.map((log) => log.morningEventId);
    this.state.currentEvent = EventSelector.selectEvent(
      this.state.emotions,
      usedEventIds
    );
  }

  /**
   * Handle morning action selection
   */
  selectMorningAction(actionId) {
    if (!this.state.currentEvent) {
      throw new Error('No current event');
    }

    const action = this.state.currentEvent.actions.find(
      (a) => a.id === actionId
    );

    if (!action) {
      throw new Error('Action not found');
    }

    // Capture emotions BEFORE applying effects
    const emotionBeforeAction = { ...this.state.emotions };

    // Apply emotion effects
    this.state.emotions = EmotionEngine.applyEffects(
      this.state.emotions,
      action.effects
    );

    // Collect tags
    this.state.dailyTags.push(...action.tags);

    // Create day log entry
    const dayLog = {
      day: this.state.currentDay,
      morningEventId: this.state.currentEvent.id,
      morningActionId: actionId,
      echoes: [],
      emotionAtStart: emotionBeforeAction,
      emotionAtEnd: { ...this.state.emotions },
      tagsCollected: [...action.tags],
    };

    // Update or create day log
    const existingLogIndex = this.state.dayLogs.findIndex(
      (log) => log.day === this.state.currentDay
    );

    if (existingLogIndex >= 0) {
      this.state.dayLogs[existingLogIndex] = dayLog;
    } else {
      this.state.dayLogs.push(dayLog);
    }
  }

  /**
   * Start night routine
   */
  startNight() {
    this.state.phase = 'night';

    // Generate echoes based on daily tags
    this.state.currentEchoes = EchoGenerator.generateEchoes(
      this.state.dailyTags
    );
  }

  /**
   * Handle echo response
   */
  selectEchoResponse(echoId, responseId) {
    if (!this.state.currentEchoes) {
      throw new Error('No current echoes');
    }

    const echo = this.state.currentEchoes.find((e) => e.id === echoId);
    if (!echo) {
      throw new Error('Echo not found');
    }

    const response = echo.responses.find((r) => r.id === responseId);
    if (!response) {
      throw new Error('Response not found');
    }

    // Apply emotion effects
    this.state.emotions = EmotionEngine.applyEffects(
      this.state.emotions,
      response.effects
    );

    // Update day log
    const currentDayLog = this.state.dayLogs.find(
      (log) => log.day === this.state.currentDay
    );

    if (currentDayLog) {
      currentDayLog.echoes.push({ echoId, responseId });
      currentDayLog.emotionAtEnd = { ...this.state.emotions };
    }
  }

  /**
   * End current day
   */
  endDay() {
    this.state.currentDay++;
    this.state.currentEvent = undefined;
    this.state.currentEchoes = undefined;

    // Check if game should end
    if (this.shouldEndGame()) {
      this.endGame();
    } else {
      this.startMorning();
    }
  }

  /**
   * Check if game should end
   */
  shouldEndGame() {
    // End after max days
    if (this.state.currentDay > this.state.maxDays) {
      return true;
    }

    // End early if overwhelmed
    const mbi = this.getMBI();
    const overwhelmedEnding = ENDINGS.find((e) => e.type === 'overwhelmed');
    if (
      overwhelmedEnding &&
      overwhelmedEnding.condition(mbi, this.state.emotions.anxiety)
    ) {
      return true;
    }

    return false;
  }

  /**
   * End the game and determine ending
   */
  endGame() {
    this.state.phase = 'ending';

    const mbi = this.getMBI();

    // Find matching ending
    for (const ending of ENDINGS) {
      if (ending.condition(mbi, this.state.emotions.anxiety)) {
        this.state.endingType = ending.type;
        break;
      }
    }
  }

  /**
   * Reset game
   */
  reset() {
    this.state = this.createInitialState();
  }

  /**
   * Set phase
   */
  setPhase(phase) {
    this.state.phase = phase;
  }

  /**
   * Serialize state to JSON
   */
  toJSON() {
    return JSON.stringify(this.state);
  }

  /**
   * Load state from JSON
   */
  static fromJSON(json) {
    const state = JSON.parse(json);
    return new GameStateManager(state);
  }
}
