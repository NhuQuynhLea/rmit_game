// ============================================
// JOURNALING GAME COMPONENT
// ============================================

import { createButton } from '../ui/Button.js';

export function createJournalingGame(onComplete) {
  const container = document.createElement('div');
  container.className = 'minigame-container animate-fadeIn';
  
  container.innerHTML = `
    <h3 class="text-2xl font-bold text-center mb-4" style="color: #f3f4f6;">
      Journal Your Thoughts
    </h3>
    <p class="text-center mb-6" style="color: #9ca3af;">
      Take a moment to write down what's on your mind.
    </p>
    
    <textarea 
      id="journal-text"
      class="journal-textarea"
      placeholder="Write your thoughts here..."
      minlength="20"
    ></textarea>
    
    <p class="text-sm text-center mt-4" style="color: #6b7280;">
      Write at least 20 characters
    </p>
    
    <div class="flex justify-center mt-6" id="button-container"></div>
  `;
  
  const textarea = container.querySelector('#journal-text');
  const buttonContainer = container.querySelector('#button-container');
  
  const button = createButton({
    text: 'Continue',
    onClick: onComplete,
    variant: 'primary',
    disabled: true
  });
  
  textarea.addEventListener('input', () => {
    if (textarea.value.length >= 20) {
      button.disabled = false;
      button.style.opacity = '1';
      button.style.cursor = 'pointer';
    } else {
      button.disabled = true;
      button.style.opacity = '0.5';
      button.style.cursor = 'not-allowed';
    }
  });
  
  buttonContainer.appendChild(button);
  
  return container;
}
