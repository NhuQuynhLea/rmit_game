// ============================================
// NIGHT SCREEN COMPONENT
// ============================================

import { createEmotionMeter } from '../ui/EmotionMeter.js';
import { createEchoCard } from '../ui/EchoCard.js';
import { createFactCard } from '../ui/FactCard.js';
import { FACT_CARDS } from '../../config/factCards.js';
import { EchoGenerator } from '../../core/EchoGenerator.js';

export function createNightScreen(day, echoes, emotions, dailyTags, onEchoResponse, onNightComplete) {
  const container = document.createElement('div');
  container.className = 'game-screen';
  container.style.background = 'linear-gradient(to bottom right, #111827, #581c87, #312e81)';
  
  let currentEchoIndex = 0;
  let showFactCard = false;
  
  const handleEchoResponse = (response) => {
    const currentEcho = echoes[currentEchoIndex];
    onEchoResponse(currentEcho.id, response.id);
    
    if (currentEchoIndex < echoes.length - 1) {
      setTimeout(() => {
        currentEchoIndex++;
        render();
      }, 500);
    } else {
      setTimeout(() => {
        showFactCard = true;
        render();
      }, 500);
    }
  };
  
  const handleFactCardContinue = () => {
    onNightComplete();
  };
  
  const render = () => {
    // Get fact card based on daily tags
    const factCardTag = EchoGenerator.getFactCardForTags(dailyTags);
    const factCardsForTag = FACT_CARDS.filter((card) => card.tag === factCardTag);
    const randomFactCard = factCardsForTag[Math.floor(Math.random() * factCardsForTag.length)] || FACT_CARDS[0];
    
    if (showFactCard) {
      container.innerHTML = '';
      container.className = 'min-h-screen flex items-center justify-center p-4';
      container.style.background = 'linear-gradient(to bottom right, #111827, #581c87, #312e81)';
      
      const wrapper = document.createElement('div');
      wrapper.className = 'w-full max-w-4xl';
      wrapper.innerHTML = `
        <div class="text-center mb-8">
          <h2 class="text-4xl font-bold mb-2" style="color: #f3f4f6;">
            Day ${day} Complete 🌙
          </h2>
          <p style="color: #9ca3af;">A moment of reflection</p>
        </div>
      `;
      wrapper.appendChild(createFactCard(randomFactCard, handleFactCardContinue));
      container.appendChild(wrapper);
      return;
    }
    
    const currentEcho = echoes[currentEchoIndex];
    
    // Add day-specific background image if available (day 1-4)
    const dayImagePath = day <= 4 ? `public/day${day}_bg.jpg` : null;
    
    container.innerHTML = `
      <div class="max-w-7xl mx-auto py-8">
        ${dayImagePath ? `
          <div style="width: 100%; max-width: 800px; margin: 0 auto 2rem auto; border-radius: 1rem; overflow: hidden; box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5); opacity: 0.7;">
            <img src="${dayImagePath}" alt="Day ${day}" style="width: 100%; height: auto; display: block;" />
          </div>
        ` : ''}
        
        <div class="text-center mb-8">
          <h2 class="text-4xl font-bold mb-2" style="color: #f3f4f6;">
            Day ${day} 🌙
          </h2>
          <p style="color: #9ca3af;">
            Night • Echo ${currentEchoIndex + 1} of ${echoes.length}
          </p>
        </div>
        
        <div class="grid grid-cols-1 gap-6">
          <div id="echo-container"></div>
          <div id="emotion-container"></div>
        </div>
      </div>
    `;
    
    const echoContainer = container.querySelector('#echo-container');
    const emotionContainer = container.querySelector('#emotion-container');
    
    echoContainer.appendChild(createEchoCard(currentEcho, handleEchoResponse));
    emotionContainer.appendChild(createEmotionMeter(emotions, true));
  };
  
  render();
  
  return container;
}
