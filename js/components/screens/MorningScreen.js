// ============================================
// MORNING SCREEN COMPONENT
// ============================================

import { createEmotionMeter } from '../ui/EmotionMeter.js';
import { createEventCard } from '../ui/EventCard.js';
import { createBreathingGame } from '../minigames/BreathingGame.js';
import { createJournalingGame } from '../minigames/JournalingGame.js';
import { createCoffeeGame } from '../minigames/CoffeeGame.js';

export function createMorningScreen(day, event, emotions, onActionComplete) {
  const container = document.createElement('div');
  container.className = 'game-screen';
  container.style.background = 'linear-gradient(to bottom right, #111827, #1e3a8a, #312e81)';
  
  let selectedAction = null;
  let showMinigame = false;
  
  const handleSelectAction = (action) => {
    selectedAction = action;
    
    if (action.minigame) {
      showMinigame = true;
      renderMinigame();
    } else {
      setTimeout(() => {
        onActionComplete(action);
      }, 500);
    }
  };
  
  const handleMinigameComplete = () => {
    if (selectedAction) {
      onActionComplete(selectedAction);
    }
  };
  
  const renderMinigame = () => {
    container.innerHTML = '';
    container.className = 'min-h-screen flex items-center justify-center p-4';
    container.style.background = 'linear-gradient(to bottom right, #111827, #1e3a8a, #312e81)';
    
    const wrapper = document.createElement('div');
    wrapper.className = 'w-full max-w-4xl';
    
    if (selectedAction.minigame === 'breathing') {
      wrapper.appendChild(createBreathingGame(handleMinigameComplete));
    } else if (selectedAction.minigame === 'journaling') {
      wrapper.appendChild(createJournalingGame(handleMinigameComplete));
    } else if (selectedAction.minigame === 'coffee') {
      wrapper.appendChild(createCoffeeGame(handleMinigameComplete));
    }
    
    container.appendChild(wrapper);
  };
  
  const renderMain = () => {
    // Add day-specific background image if available (day 1-4)
    const dayImagePath = day <= 4 ? `public/day${day}_bg.jpg` : null;
    
    container.innerHTML = `
      <div class="max-w-7xl mx-auto py-8">
        ${dayImagePath ? `
          <div style="width: 100%; max-width: 800px; margin: 0 auto 2rem auto; border-radius: 1rem; overflow: hidden; box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);">
            <img src="${dayImagePath}" alt="Day ${day}" style="width: 100%; height: auto; display: block;" />
          </div>
        ` : ''}
        
        <div class="text-center mb-8">
          <h2 class="text-4xl font-bold mb-2" style="color: #f3f4f6;">
            Day ${day} ☀️
          </h2>
          <p style="color: #9ca3af;">Morning</p>
        </div>
        
        <div class="grid grid-cols-1 gap-6" style="display: grid; grid-template-columns: 1fr;">
          <div id="event-container"></div>
          <div id="emotion-container"></div>
        </div>
      </div>
    `;
    
    const eventContainer = container.querySelector('#event-container');
    const emotionContainer = container.querySelector('#emotion-container');
    
    eventContainer.appendChild(createEventCard(event, emotions, handleSelectAction));
    emotionContainer.appendChild(createEmotionMeter(emotions, true));
  };
  
  if (showMinigame && selectedAction?.minigame) {
    renderMinigame();
  } else {
    renderMain();
  }
  
  return container;
}
