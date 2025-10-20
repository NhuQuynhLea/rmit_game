// ============================================
// ENDING SCREEN COMPONENT
// ============================================

import { ENDINGS } from '../../config/endings.js';
import { createButton } from '../ui/Button.js';
import { createEmotionMeter } from '../ui/EmotionMeter.js';
import { EmotionEngine } from '../../core/EmotionEngine.js';

export function createEndingScreen(endingType, finalEmotions, dayLogs, onRestart) {
  const container = document.createElement('div');
  container.className = 'ending-screen';
  
  const ending = ENDINGS.find((e) => e.type === endingType) || ENDINGS[2];
  const finalMBI = EmotionEngine.calculateMBI(finalEmotions);
  
  const getEndingGradient = () => {
    switch (endingType) {
      case 'healing':
        return 'linear-gradient(to bottom right, #064e3b, #134e4a, #1e3a8a)';
      case 'overwhelmed':
        return 'linear-gradient(to bottom right, #7f1d1d, #581c87, #111827)';
      default:
        return 'linear-gradient(to bottom right, #111827, #312e81, #581c87)';
    }
  };
  
  const getEndingIcon = () => {
    switch (endingType) {
      case 'healing': return '🌤️';
      case 'overwhelmed': return '🌑';
      default: return '🌫️';
    }
  };
  
  container.style.background = getEndingGradient();
  
  container.innerHTML = `
    <div class="max-w-4xl mx-auto py-12" style="padding: 3rem 1rem;">
      <div class="text-center mb-12">
        <div style="font-size: 6rem; margin-bottom: 1.5rem;">${getEndingIcon()}</div>
        <h1 class="text-5xl font-bold mb-4" style="color: #f3f4f6;">
          ${ending.title}
        </h1>
      </div>
      
      <div class="card p-8 mb-8">
        <p class="text-2xl text-center mb-8" style="color: #e5e7eb; line-height: 1.75;">
          ${ending.message}
        </p>
        
        <div class="grid grid-cols-1 gap-6 mb-8" style="display: grid; grid-template-columns: 1fr;">
          <div class="card p-6">
            <h3 class="text-lg font-semibold mb-4" style="color: #d1d5db;">
              Your Journey
            </h3>
            <div style="color: #9ca3af;">
              <p>Days survived: <span style="color: #e5e7eb; font-weight: bold;">${dayLogs.length}</span></p>
              <p style="margin-top: 0.5rem;">Final MBI: <span style="font-weight: bold; color: ${
                finalMBI >= 5 ? '#4ade80' : finalMBI >= -2 ? '#facc15' : '#f87171'
              };">${finalMBI > 0 ? '+' : ''}${finalMBI}</span></p>
            </div>
          </div>
          
          <div id="emotion-meter-container"></div>
        </div>
        
        <div class="card p-6 mb-8">
          <h3 class="text-lg font-semibold mb-4 text-center" style="color: #d1d5db;">
            Remember
          </h3>
          <p class="text-center" style="color: #d1d5db; line-height: 1.75;">
            Mental health is a journey, not a destination. Every echo deserves to be heard. 
            If you're struggling, please reach out to someone you trust or a mental health professional.
          </p>
        </div>
        
        <div class="flex flex-col items-center gap-4">
          <div id="restart-button-container"></div>
          
          <div class="text-center text-sm mt-4" style="color: #6b7280;">
            <p>💙 You are not alone</p>
            <p style="margin-top: 0.5rem;">If you need help, please visit:</p>
            <p style="color: #60a5fa; margin-top: 0.25rem;">988 Suicide & Crisis Lifeline (US)</p>
            <p style="color: #60a5fa; margin-top: 0.25rem;">Crisis Text Line: Text HOME to 741741</p>
          </div>
        </div>
      </div>
    </div>
  `;
  
  const emotionMeterContainer = container.querySelector('#emotion-meter-container');
  emotionMeterContainer.appendChild(createEmotionMeter(finalEmotions, false));
  
  const restartButtonContainer = container.querySelector('#restart-button-container');
  const restartButton = createButton({
    text: 'Play Again',
    onClick: onRestart,
    variant: 'primary'
  });
  restartButton.style.width = '16rem';
  restartButtonContainer.appendChild(restartButton);
  
  return container;
}
