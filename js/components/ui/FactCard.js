// ============================================
// FACT CARD COMPONENT
// ============================================

import { createButton } from './Button.js';

export function createFactCard(factCard, onContinue) {
  const container = document.createElement('div');
  container.className = 'card p-8 max-w-2xl mx-auto animate-fadeIn';
  container.style.background = 'linear-gradient(to bottom right, rgba(13, 148, 136, 0.3), rgba(37, 99, 235, 0.3))';
  container.style.borderColor = 'rgba(20, 184, 166, 0.5)';
  
  const getTagIcon = (tag) => {
    switch (tag) {
      case 'happiness': return '💚';
      case 'connection': return '💙';
      case 'anxiety': return '🧠';
    }
  };
  
  const content = document.createElement('div');
  content.innerHTML = `
    <div class="flex items-center gap-3 mb-6">
      <span style="font-size: 2.5rem;">${getTagIcon(factCard.tag)}</span>
      <h3 class="text-2xl font-bold" style="color: #f3f4f6;">${factCard.title}</h3>
    </div>
    
    <p class="text-lg mb-6" style="color: #e5e7eb; line-height: 1.75;">
      ${factCard.content}
    </p>
    
    ${factCard.source ? `
      <p class="text-sm italic mb-6" style="color: #9ca3af;">
        Source: ${factCard.source}
      </p>
    ` : ''}
    
    <div class="flex justify-center pt-4" id="button-container"></div>
  `;
  
  container.appendChild(content);
  
  const buttonContainer = content.querySelector('#button-container');
  const button = createButton({
    text: 'Continue',
    onClick: onContinue,
    variant: 'primary'
  });
  buttonContainer.appendChild(button);
  
  return container;
}
