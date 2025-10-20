// ============================================
// GAME ENDINGS
// ============================================

import { ENDING_CONDITIONS } from './constants.js';

export const ENDINGS = [
  {
    type: 'healing',
    title: '🌤 Healing',
    message: 'You made peace with your echoes. The room feels lighter now, and so do you. Some days will still be hard, but you\'ve learned that you can face them. You\'re not alone in this.',
    condition: (mbi) => mbi >= ENDING_CONDITIONS.HEALING.mbi,
  },
  {
    type: 'overwhelmed',
    title: '🌑 Overwhelmed',
    message: 'Sometimes it\'s hard. The echoes feel louder than ever. But you\'re still here, and that matters. Tomorrow is a new day. It\'s okay to ask for help.',
    condition: (mbi, anxiety) =>
      mbi < ENDING_CONDITIONS.OVERWHELMED.mbi || anxiety >= ENDING_CONDITIONS.OVERWHELMED.anxiety,
  },
  {
    type: 'in_progress',
    title: '🌫 In Progress',
    message: 'Maybe tomorrow will be better. You\'re learning to listen to your echoes without letting them consume you. Progress isn\'t linear, and that\'s okay. Keep going.',
    condition: () => true, // Default ending
  },
];
