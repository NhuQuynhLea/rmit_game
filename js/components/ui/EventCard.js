// ============================================
// EVENT CARD COMPONENT
// ============================================

import { EventSelector } from '../../core/EventSelector.js';

export function createEventCard(event, emotions, onSelectAction) {
  const container = document.createElement('div');
  container.className = 'card card-hover p-8 max-w-2xl mx-auto animate-fadeIn';
  
  const availableActions = EventSelector.getAvailableActions(event, emotions);
  
  const getCategoryIcon = (category) => {
    switch (category) {
      case 'positive': return '☀️';
      case 'negative': return '🌧️';
      default: return '🌤️';
    }
  };
  
  const getEffectText = (action) => {
    const effects = [];
    if (action.effects.happiness) {
      effects.push(`${action.effects.happiness > 0 ? '+' : ''}${action.effects.happiness} Happiness`);
    }
    if (action.effects.connection) {
      effects.push(`${action.effects.connection > 0 ? '+' : ''}${action.effects.connection} Connection`);
    }
    if (action.effects.anxiety) {
      effects.push(`${action.effects.anxiety > 0 ? '+' : ''}${action.effects.anxiety} Anxiety`);
    }
    return effects.join(', ');
  };
  
  container.innerHTML = `
    <div class="flex items-center gap-3 mb-4">
      <span style="font-size: 2.5rem;">${getCategoryIcon(event.category)}</span>
      <h2 class="text-2xl font-bold" style="color: #f3f4f6;">${event.title}</h2>
    </div>
    
    <p class="text-lg mb-8" style="color: #d1d5db; line-height: 1.75;">
      ${event.description}
    </p>
    
    <div class="flex flex-col gap-3">
      <p class="text-sm mb-3" style="color: #9ca3af;">What will you do?</p>
      <div id="actions-container"></div>
      ${event.actions.length !== availableActions.length ? `
        <p class="text-xs italic mt-4" style="color: #6b7280;">
          Some actions are unavailable based on your current emotional state.
        </p>
      ` : ''}
    </div>
  `;
  
  const actionsContainer = container.querySelector('#actions-container');
  
  availableActions.forEach(action => {
    const actionDiv = document.createElement('div');
    actionDiv.className = 'card cursor-pointer p-4';
    actionDiv.style.transition = 'all 0.2s';
    
    actionDiv.innerHTML = `
      <div class="flex items-start justify-between gap-4">
        <div class="flex-1">
          <p class="font-medium mb-1" style="color: #e5e7eb;">${action.text}</p>
          <p class="text-xs" style="color: #6b7280;">${getEffectText(action)}</p>
        </div>
        ${action.minigame ? `
          <span class="text-xs px-2 py-1 rounded" style="background: rgba(168, 85, 247, 0.2); color: #c084fc;">
            Mini-game
          </span>
        ` : ''}
      </div>
    `;
    
    actionDiv.addEventListener('click', () => onSelectAction(action));
    actionDiv.addEventListener('mouseenter', () => {
      actionDiv.style.borderColor = '#4b5563';
      actionDiv.style.backgroundColor = 'rgba(55, 65, 81, 0.5)';
    });
    actionDiv.addEventListener('mouseleave', () => {
      actionDiv.style.borderColor = '#374151';
      actionDiv.style.backgroundColor = '#1f2937';
    });
    
    actionsContainer.appendChild(actionDiv);
  });
  
  return container;
}
