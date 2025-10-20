// ============================================
// COFFEE GAME COMPONENT
// ============================================

import { createButton } from '../ui/Button.js';

export function createCoffeeGame(onComplete) {
  const container = document.createElement('div');
  container.className = 'minigame-container animate-fadeIn';
  
  let step = 0;
  const steps = [
    { text: 'Grind the beans...', emoji: '☕', duration: 2000 },
    { text: 'Heat the water...', emoji: '💧', duration: 2000 },
    { text: 'Pour slowly...', emoji: '🫖', duration: 2000 },
    { text: 'Enjoy the aroma...', emoji: '✨', duration: 2000 },
  ];
  
  const render = () => {
    if (step >= steps.length) {
      container.innerHTML = `
        <div class="text-center">
          <div style="font-size: 4rem; margin-bottom: 1.5rem;">☕</div>
          <h3 class="text-2xl font-bold mb-4" style="color: #f3f4f6;">Perfect Coffee</h3>
          <p class="mb-8" style="color: #d1d5db;">
            You took your time and made something special.
          </p>
          <div id="button-container"></div>
        </div>
      `;
      const buttonContainer = container.querySelector('#button-container');
      const button = createButton({
        text: 'Continue',
        onClick: onComplete,
        variant: 'primary'
      });
      buttonContainer.appendChild(button);
      return;
    }
    
    const currentStep = steps[step];
    container.innerHTML = `
      <h3 class="text-2xl font-bold text-center mb-8" style="color: #f3f4f6;">
        Making Coffee
      </h3>
      
      <div class="flex flex-col items-center justify-center py-12">
        <div class="animate-pulse" style="font-size: 6rem; margin-bottom: 2rem;">
          ${currentStep.emoji}
        </div>
        <p class="text-xl" style="color: #d1d5db;">
          ${currentStep.text}
        </p>
      </div>
      
      <div style="width: 100%; height: 4px; background: #374151; border-radius: 9999px; overflow: hidden;">
        <div style="height: 100%; background: #3b82f6; width: ${((step + 1) / steps.length) * 100}%; transition: width 0.5s;"></div>
      </div>
    `;
  };
  
  const nextStep = () => {
    step++;
    render();
    
    if (step < steps.length) {
      setTimeout(nextStep, steps[step - 1].duration);
    }
  };
  
  render();
  setTimeout(nextStep, steps[0].duration);
  
  return container;
}
