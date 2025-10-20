// ============================================
// WELCOME SCREEN COMPONENT
// ============================================

import { createButton } from '../ui/Button.js';

export function createWelcomeScreen(onStart, onContinue, hasSavedGame) {
  const container = document.createElement('div');
  container.className = 'welcome-screen';
  
  container.innerHTML = `
    <div class="max-w-2xl w-full text-center" style="padding: 1rem;">
      <div style="margin-bottom: 2rem;">
        <h1 class="text-4xl font-bold mb-4" style="
          background: linear-gradient(to right, #60a5fa, #a855f7);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        ">
          Echoes in the Room
        </h1>
        <p class="text-xl" style="color: #d1d5db;">
          A journey through loneliness and self-discovery
        </p>
      </div>
      
      <div class="card p-8 mb-8">
        <p class="mb-6" style="color: #d1d5db; line-height: 1.75;">
          You live alone in a small room. Each day brings new challenges, and each night brings echoes of your choices. 
          Can you find balance in the quiet moments?
        </p>
        
        <div class="flex flex-col gap-4 items-center" id="buttons-container"></div>
      </div>
      
      <div class="text-sm" style="color: #6b7280;">
        <p>🎮 A game about mental health awareness</p>
        <p style="margin-top: 0.5rem;">Best experienced with sound and in a quiet space</p>
      </div>
    </div>
  `;
  
  const buttonsContainer = container.querySelector('#buttons-container');
  
  const newGameButton = createButton({
    text: 'New Game',
    onClick: onStart,
    variant: 'primary',
    className: 'w-full'
  });
  newGameButton.style.maxWidth = '16rem';
  buttonsContainer.appendChild(newGameButton);
  
  if (hasSavedGame && onContinue) {
    const continueButton = createButton({
      text: 'Continue',
      onClick: onContinue,
      variant: 'secondary',
      className: 'w-full'
    });
    continueButton.style.maxWidth = '16rem';
    buttonsContainer.appendChild(continueButton);
  }
  
  return container;
}
