// ============================================
// BREATHING GAME COMPONENT
// ============================================

import { createButton } from '../ui/Button.js';

export function createBreathingGame(onComplete) {
  const container = document.createElement('div');
  container.className = 'minigame-container animate-fadeIn';
  
  let phase = 'inhale';
  let count = 4;
  let cycle = 0;
  const totalCycles = 3;
  let timer = null;
  
  const getPhaseText = () => {
    switch (phase) {
      case 'inhale': return 'Breathe In';
      case 'hold': return 'Hold';
      case 'exhale': return 'Breathe Out';
    }
  };
  
  const getPhaseColor = () => {
    switch (phase) {
      case 'inhale': return 'linear-gradient(to bottom right, #3b82f6, #06b6d4)';
      case 'hold': return 'linear-gradient(to bottom right, #a855f7, #ec4899)';
      case 'exhale': return 'linear-gradient(to bottom right, #22c55e, #14b8a6)';
    }
  };
  
  const getScale = () => {
    switch (phase) {
      case 'inhale': return 1.1;
      case 'exhale': return 0.9;
      default: return 1;
    }
  };
  
  const render = () => {
    if (cycle >= totalCycles) {
      container.innerHTML = `
        <div class="text-center">
          <div style="font-size: 4rem; margin-bottom: 1.5rem;">✨</div>
          <h3 class="text-2xl font-bold mb-4" style="color: #f3f4f6;">Well Done</h3>
          <p class="mb-8" style="color: #d1d5db;">
            You completed the breathing exercise. Notice how you feel.
          </p>
          <div id="button-container"></div>
        </div>
      `;
      const buttonContainer = container.querySelector('#button-container');
      const button = createButton({
        text: 'Continue',
        onClick: () => {
          if (timer) clearInterval(timer);
          onComplete();
        },
        variant: 'primary'
      });
      buttonContainer.appendChild(button);
      return;
    }
    
    container.innerHTML = `
      <h3 class="text-2xl font-bold text-center mb-2" style="color: #f3f4f6;">
        Breathing Exercise
      </h3>
      <p class="text-sm text-center mb-8" style="color: #9ca3af;">
        Cycle ${cycle + 1} of ${totalCycles}
      </p>
      
      <div class="flex flex-col items-center justify-center py-12">
        <div id="breathing-circle" style="
          width: 200px;
          height: 200px;
          border-radius: 50%;
          background: ${getPhaseColor()};
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
          transition: transform 1s ease-in-out;
          transform: scale(${getScale()});
        ">
          <div class="text-center">
            <div style="font-size: 4rem; font-weight: bold; color: white; margin-bottom: 0.5rem;">${count}</div>
            <div style="font-size: 1.25rem; color: rgba(255, 255, 255, 0.9);">${getPhaseText()}</div>
          </div>
        </div>
      </div>
      
      <p class="text-sm text-center mt-8" style="color: #9ca3af;">
        Follow the circle's rhythm and breathe along
      </p>
    `;
  };
  
  const startTimer = () => {
    timer = setInterval(() => {
      count--;
      
      if (count <= 0) {
        if (phase === 'inhale') {
          phase = 'hold';
          count = 4;
        } else if (phase === 'hold') {
          phase = 'exhale';
          count = 4;
        } else {
          cycle++;
          phase = 'inhale';
          count = 4;
        }
      }
      
      render();
      
      if (cycle >= totalCycles && timer) {
        clearInterval(timer);
      }
    }, 1000);
  };
  
  render();
  startTimer();
  
  return container;
}
