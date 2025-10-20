// ============================================
// ECHO CARD COMPONENT
// ============================================

export function createEchoCard(echo, onSelectResponse) {
  const container = document.createElement('div');
  container.className = 'card p-8 max-w-2xl mx-auto animate-fadeIn';
  container.style.background = 'linear-gradient(to bottom right, rgba(67, 56, 202, 0.3), rgba(109, 40, 217, 0.3))';
  container.style.borderColor = 'rgba(99, 102, 241, 0.5)';
  
  const getToneIcon = (tone) => {
    switch (tone) {
      case 'positive': return '✨';
      case 'negative': return '🌑';
      default: return '🌙';
    }
  };
  
  const getEffectText = (response) => {
    const effects = [];
    if (response.effects.happiness) {
      effects.push(`${response.effects.happiness > 0 ? '+' : ''}${response.effects.happiness} Happiness`);
    }
    if (response.effects.connection) {
      effects.push(`${response.effects.connection > 0 ? '+' : ''}${response.effects.connection} Connection`);
    }
    if (response.effects.anxiety) {
      effects.push(`${response.effects.anxiety > 0 ? '+' : ''}${response.effects.anxiety} Anxiety`);
    }
    return effects.join(', ');
  };
  
  const getToneColor = (tone) => {
    switch (tone) {
      case 'positive': return '#4ade80';
      case 'negative': return '#f87171';
      default: return '#9ca3af';
    }
  };
  
  container.innerHTML = `
    <div class="flex items-center gap-3 mb-6">
      <span style="font-size: 2rem;">${getToneIcon(echo.tone)}</span>
      <div style="height: 1px; flex: 1; background: linear-gradient(to right, rgba(99, 102, 241, 0.5), transparent);"></div>
    </div>
    
    <blockquote class="text-xl mb-8 italic" style="color: #e5e7eb; line-height: 1.75;">
      "${echo.message}"
    </blockquote>
    
    <div class="flex flex-col gap-3">
      <p class="text-sm mb-3" style="color: #9ca3af;">How do you respond?</p>
      <div id="responses-container"></div>
    </div>
  `;
  
  const responsesContainer = container.querySelector('#responses-container');
  
  echo.responses.forEach(response => {
    const responseDiv = document.createElement('div');
    responseDiv.className = 'card cursor-pointer p-4';
    responseDiv.style.transition = 'all 0.2s';
    
    responseDiv.innerHTML = `
      <div class="flex items-start justify-between gap-4">
        <div class="flex-1">
          <p class="font-medium mb-1" style="color: #e5e7eb;">"${response.text}"</p>
          <p class="text-xs" style="color: #6b7280;">${getEffectText(response)}</p>
        </div>
        <div style="width: 8px; height: 8px; border-radius: 50%; margin-top: 8px; background-color: ${getToneColor(response.tone)};"></div>
      </div>
    `;
    
    responseDiv.addEventListener('click', () => onSelectResponse(response));
    responseDiv.addEventListener('mouseenter', () => {
      responseDiv.style.borderColor = '#6366f1';
      responseDiv.style.backgroundColor = 'rgba(55, 65, 81, 0.5)';
    });
    responseDiv.addEventListener('mouseleave', () => {
      responseDiv.style.borderColor = '#374151';
      responseDiv.style.backgroundColor = '#1f2937';
    });
    
    responsesContainer.appendChild(responseDiv);
  });
  
  return container;
}
