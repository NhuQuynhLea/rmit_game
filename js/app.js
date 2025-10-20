// ============================================
// MAIN APP
// ============================================

import { GameStateManager } from './core/GameState.js';
import { StorageManager } from './utils/storage.js';
import { createWelcomeScreen } from './components/screens/WelcomeScreen.js';
import { createIntroScreen } from './components/screens/IntroScreen.js';
import { createMorningScreen } from './components/screens/MorningScreen.js';
import { createNightScreen } from './components/screens/NightScreen.js';
import { createEndingScreen } from './components/screens/EndingScreen.js';

class Game {
  constructor() {
    this.gameManager = null;
    this.hasSavedGame = false;
    this.appContainer = document.getElementById('app');
    this.init();
  }

  init() {
    const savedState = StorageManager.loadState();
    this.hasSavedGame = savedState !== null;
    
    // Start with welcome screen
    this.gameManager = new GameStateManager();
    this.render();
  }

  handleNewGame() {
    this.gameManager = new GameStateManager();
    this.gameManager.setPhase('intro');
    StorageManager.clearState();
    this.render();
  }

  handleContinueGame() {
    const savedState = StorageManager.loadState();
    if (savedState) {
      this.gameManager = GameStateManager.fromJSON(savedState);
      this.render();
    }
  }

  handleIntroComplete() {
    if (!this.gameManager) return;
    this.gameManager.setPhase('morning');
    this.gameManager.startMorning();
    this.saveState();
    this.render();
  }

  handleMorningActionComplete(action) {
    if (!this.gameManager) return;
    
    this.gameManager.selectMorningAction(action.id);
    this.gameManager.startNight();
    this.saveState();
    this.render();
  }

  handleEchoResponse(echoId, responseId) {
    if (!this.gameManager) return;
    this.gameManager.selectEchoResponse(echoId, responseId);
    this.saveState();
    this.render();
  }

  handleNightComplete() {
    if (!this.gameManager) return;
    this.gameManager.endDay();
    this.saveState();
    this.render();
  }

  handleRestart() {
    this.gameManager = new GameStateManager();
    StorageManager.clearState();
    this.render();
  }

  saveState() {
    if (this.gameManager) {
      const state = this.gameManager.getState();
      if (state.phase !== 'welcome') {
        StorageManager.saveState(this.gameManager.toJSON());
      }
    }
  }

  render() {
    if (!this.gameManager) {
      this.appContainer.innerHTML = '<div class="loading">Loading...</div>';
      return;
    }

    const state = this.gameManager.getState();
    
    // Clear container
    this.appContainer.innerHTML = '';
    
    // Render appropriate screen based on game phase
    let screen;
    
    switch (state.phase) {
      case 'welcome':
        screen = createWelcomeScreen(
          () => this.handleNewGame(),
          () => this.handleContinueGame(),
          this.hasSavedGame
        );
        break;

      case 'intro':
        screen = createIntroScreen(() => this.handleIntroComplete());
        break;

      case 'morning':
        if (!state.currentEvent) {
          this.appContainer.innerHTML = '<div class="loading">Loading morning...</div>';
          return;
        }
        screen = createMorningScreen(
          state.currentDay,
          state.currentEvent,
          state.emotions,
          (action) => this.handleMorningActionComplete(action)
        );
        break;

      case 'night':
        if (!state.currentEchoes) {
          this.appContainer.innerHTML = '<div class="loading">Loading night...</div>';
          return;
        }
        screen = createNightScreen(
          state.currentDay,
          state.currentEchoes,
          state.emotions,
          state.dailyTags,
          (echoId, responseId) => this.handleEchoResponse(echoId, responseId),
          () => this.handleNightComplete()
        );
        break;

      case 'ending':
        screen = createEndingScreen(
          state.endingType || 'in_progress',
          state.emotions,
          state.dayLogs,
          () => this.handleRestart()
        );
        break;

      default:
        this.appContainer.innerHTML = '<div class="loading">Unknown game state</div>';
        return;
    }
    
    if (screen) {
      this.appContainer.appendChild(screen);
    }
  }
}

// Initialize the game when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  new Game();
});
