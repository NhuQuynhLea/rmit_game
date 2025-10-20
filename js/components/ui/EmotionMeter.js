// ============================================
// EMOTION METER COMPONENT
// ============================================

import { EmotionEngine } from '../../core/EmotionEngine.js';

export function createEmotionMeter(emotions, showMBI = true) {
  const container = document.createElement('div');
  container.className = 'card p-6';
  
  const mbi = EmotionEngine.calculateMBI(emotions);
  
  const emotionData = [
    {
      name: 'Happiness',
      value: emotions.happiness,
      icon: '💚',
      key: 'happiness',
    },
    {
      name: 'Connection',
      value: emotions.connection,
      icon: '💙',
      key: 'connection',
    },
    {
      name: 'Anxiety',
      value: emotions.anxiety,
      icon: '💔',
      key: 'anxiety',
    },
  ];
  
  container.innerHTML = `
    <h3 class="text-lg font-semibold mb-4" style="color: #e5e7eb;">Emotion Meter</h3>
    <div class="emotion-meter">
      ${emotionData.map(emotion => `
        <div class="emotion-bar">
          <span class="emotion-label">
            <span>${emotion.icon}</span>
            <span>${emotion.name}</span>
          </span>
          <div class="emotion-progress">
            <div class="emotion-fill" style="width: ${(emotion.value / 10) * 100}%; background-color: ${EmotionEngine.getEmotionColor(emotion.key, emotion.value)};"></div>
          </div>
          <span class="emotion-value" style="color: ${EmotionEngine.getEmotionColor(emotion.key, emotion.value)};">
            ${emotion.value}/10
          </span>
        </div>
      `).join('')}
    </div>
    ${showMBI ? `
      <div class="mt-6 pt-4" style="border-top: 1px solid #374151;">
        <div class="flex justify-between items-center">
          <span class="text-sm" style="color: #9ca3af;">Mental Balance</span>
          <span class="text-lg font-bold" style="color: ${mbi >= 5 ? '#4ade80' : mbi >= -2 ? '#facc15' : '#f87171'};">
            ${mbi > 0 ? '+' : ''}${mbi}
          </span>
        </div>
      </div>
    ` : ''}
  `;
  
  return container;
}
