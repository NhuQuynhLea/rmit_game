// ============================================
// MORNING EVENTS (20 events)
// ============================================

export const EVENTS = [
  // POSITIVE EVENTS (High MBI favored)
  {
    id: 'E01',
    title: 'Morning Sunlight',
    description: 'Warm sunlight streams through your window. It feels like a good day.',
    category: 'positive',
    weight: { high: 3, medium: 2, low: 1 },
    actions: [
      {
        id: 'E01_A1',
        text: 'Open the curtains wide',
        effects: { happiness: 2, connection: 1 },
        tags: ['happiness'],
      },
      {
        id: 'E01_A2',
        text: 'Sit by the window for a moment',
        effects: { happiness: 1, anxiety: -1 },
        tags: ['happiness'],
      },
      {
        id: 'E01_A3',
        text: 'Stay in bed a bit longer',
        effects: { anxiety: 1 },
        tags: ['anxiety'],
      },
    ],
  },
  {
    id: 'E02',
    title: 'Friend Message',
    description: 'Your phone buzzes. A friend sent you a funny meme.',
    category: 'positive',
    weight: { high: 3, medium: 2, low: 1 },
    actions: [
      {
        id: 'E02_A1',
        text: 'Reply with a laugh emoji',
        effects: { connection: 2, happiness: 1 },
        tags: ['connection'],
      },
      {
        id: 'E02_A2',
        text: 'React but don\'t reply',
        effects: { connection: 1 },
        tags: ['connection'],
      },
      {
        id: 'E02_A3',
        text: 'Ignore it for now',
        effects: { connection: -1, anxiety: 1 },
        tags: ['anxiety'],
      },
    ],
  },
  {
    id: 'E03',
    title: 'Morning Coffee',
    description: 'You feel like making your favorite coffee today.',
    category: 'positive',
    weight: { high: 2, medium: 2, low: 1 },
    actions: [
      {
        id: 'E03_A1',
        text: 'Make it carefully, enjoy the process',
        effects: { happiness: 2 },
        tags: ['happiness'],
        minigame: 'coffee',
      },
      {
        id: 'E03_A2',
        text: 'Quick instant coffee',
        effects: { happiness: 1 },
        tags: ['happiness'],
      },
      {
        id: 'E03_A3',
        text: 'Skip it today',
        effects: { anxiety: 1 },
        tags: ['anxiety'],
      },
    ],
  },

  // NEUTRAL EVENTS
  {
    id: 'E04',
    title: 'Deadline Reminder',
    description: 'You remember you have work to do today.',
    category: 'neutral',
    weight: { high: 2, medium: 3, low: 2 },
    actions: [
      {
        id: 'E04_A1',
        text: 'Start working right away',
        effects: { happiness: 1, anxiety: 1 },
        tags: ['happiness', 'anxiety'],
      },
      {
        id: 'E04_A2',
        text: 'Take 5 minutes to breathe first',
        effects: { anxiety: -2 },
        tags: ['anxiety'],
        minigame: 'breathing',
      },
      {
        id: 'E04_A3',
        text: 'Procrastinate a bit',
        effects: { happiness: -1, anxiety: 2 },
        tags: ['anxiety'],
      },
    ],
  },
  {
    id: 'E05',
    title: 'Social Media Scroll',
    description: 'You pick up your phone and start scrolling.',
    category: 'neutral',
    weight: { high: 1, medium: 3, low: 2 },
    actions: [
      {
        id: 'E05_A1',
        text: 'Just 5 minutes',
        effects: { happiness: 1, connection: -1 },
        tags: ['happiness'],
      },
      {
        id: 'E05_A2',
        text: 'Message someone instead',
        effects: { connection: 2 },
        tags: ['connection'],
      },
      {
        id: 'E05_A3',
        text: 'Put phone away',
        effects: { anxiety: -1 },
        tags: ['anxiety'],
      },
    ],
  },
  {
    id: 'E06',
    title: 'Messy Room',
    description: 'Your room is getting cluttered.',
    category: 'neutral',
    weight: { high: 2, medium: 3, low: 2 },
    actions: [
      {
        id: 'E06_A1',
        text: 'Clean up a little',
        effects: { happiness: 2, anxiety: -1 },
        tags: ['happiness'],
      },
      {
        id: 'E06_A2',
        text: 'Just make the bed',
        effects: { happiness: 1 },
        tags: ['happiness'],
      },
      {
        id: 'E06_A3',
        text: 'Deal with it later',
        effects: { anxiety: 1 },
        tags: ['anxiety'],
      },
    ],
  },
  {
    id: 'E07',
    title: 'Meal Time',
    description: 'You should probably eat something.',
    category: 'neutral',
    weight: { high: 2, medium: 3, low: 2 },
    actions: [
      {
        id: 'E07_A1',
        text: 'Cook a proper meal',
        effects: { happiness: 2 },
        tags: ['happiness'],
      },
      {
        id: 'E07_A2',
        text: 'Quick snack',
        effects: { happiness: 1 },
        tags: ['happiness'],
      },
      {
        id: 'E07_A3',
        text: 'Skip it',
        effects: { anxiety: 2, happiness: -1 },
        tags: ['anxiety'],
      },
    ],
  },
  {
    id: 'E08',
    title: 'Music Mood',
    description: 'You feel like listening to music.',
    category: 'neutral',
    weight: { high: 2, medium: 3, low: 1 },
    actions: [
      {
        id: 'E08_A1',
        text: 'Upbeat playlist',
        effects: { happiness: 2 },
        tags: ['happiness'],
      },
      {
        id: 'E08_A2',
        text: 'Calm instrumental',
        effects: { anxiety: -1, happiness: 1 },
        tags: ['happiness'],
      },
      {
        id: 'E08_A3',
        text: 'Sad songs',
        effects: { anxiety: 1 },
        tags: ['anxiety'],
      },
    ],
  },

  // NEGATIVE EVENTS (Low MBI favored)
  {
    id: 'E09',
    title: 'Restless Night',
    description: 'You didn\'t sleep well. Everything feels heavy.',
    category: 'negative',
    weight: { high: 1, medium: 2, low: 3 },
    actions: [
      {
        id: 'E09_A1',
        text: 'Try to push through',
        effects: { anxiety: 2, happiness: -1 },
        tags: ['anxiety'],
      },
      {
        id: 'E09_A2',
        text: 'Take it slow today',
        effects: { anxiety: -1 },
        tags: ['anxiety'],
      },
      {
        id: 'E09_A3',
        text: 'Go back to sleep',
        effects: { connection: -1, happiness: 1 },
        tags: ['connection'],
      },
    ],
  },
  {
    id: 'E10',
    title: 'Unanswered Messages',
    description: 'You have messages you haven\'t replied to.',
    category: 'negative',
    weight: { high: 1, medium: 2, low: 3 },
    actions: [
      {
        id: 'E10_A1',
        text: 'Reply to them now',
        effects: { connection: 2, anxiety: -1 },
        tags: ['connection'],
      },
      {
        id: 'E10_A2',
        text: 'Reply to one person',
        effects: { connection: 1 },
        tags: ['connection'],
      },
      {
        id: 'E10_A3',
        text: 'I\'ll do it later',
        effects: { connection: -2, anxiety: 2 },
        tags: ['anxiety'],
      },
    ],
  },
  {
    id: 'E11',
    title: 'Overwhelming Tasks',
    description: 'Your to-do list feels impossible.',
    category: 'negative',
    weight: { high: 1, medium: 2, low: 3 },
    actions: [
      {
        id: 'E11_A1',
        text: 'Break it into small steps',
        effects: { anxiety: -2, happiness: 1 },
        tags: ['happiness'],
      },
      {
        id: 'E11_A2',
        text: 'Just pick one thing',
        effects: { anxiety: -1 },
        tags: ['anxiety'],
      },
      {
        id: 'E11_A3',
        text: 'Stare at it anxiously',
        effects: { anxiety: 3, happiness: -1 },
        tags: ['anxiety'],
      },
    ],
  },
  {
    id: 'E12',
    title: 'Lonely Feeling',
    description: 'The silence in your room feels louder than usual.',
    category: 'negative',
    weight: { high: 1, medium: 2, low: 3 },
    actions: [
      {
        id: 'E12_A1',
        text: 'Reach out to someone',
        effects: { connection: 2, anxiety: -1 },
        tags: ['connection'],
      },
      {
        id: 'E12_A2',
        text: 'Write in your journal',
        effects: { anxiety: -1, happiness: 1 },
        tags: ['happiness'],
        minigame: 'journaling',
      },
      {
        id: 'E12_A3',
        text: 'Just sit with it',
        effects: { connection: -1, anxiety: 2 },
        tags: ['anxiety'],
      },
    ],
  },
  {
    id: 'E13',
    title: 'Comparison Trap',
    description: 'You see others succeeding online. You feel left behind.',
    category: 'negative',
    weight: { high: 1, medium: 2, low: 3 },
    actions: [
      {
        id: 'E13_A1',
        text: 'Close the app',
        effects: { anxiety: -1 },
        tags: ['anxiety'],
      },
      {
        id: 'E13_A2',
        text: 'Remind yourself of your progress',
        effects: { happiness: 1, anxiety: -1 },
        tags: ['happiness'],
      },
      {
        id: 'E13_A3',
        text: 'Keep scrolling',
        effects: { anxiety: 2, happiness: -2 },
        tags: ['anxiety'],
      },
    ],
  },
  {
    id: 'E14',
    title: 'Cancelled Plans',
    description: 'Someone cancelled plans with you last minute.',
    category: 'negative',
    weight: { high: 1, medium: 2, low: 3 },
    actions: [
      {
        id: 'E14_A1',
        text: 'It\'s okay, reschedule',
        effects: { connection: 1 },
        tags: ['connection'],
      },
      {
        id: 'E14_A2',
        text: 'Feel disappointed',
        effects: { connection: -1, anxiety: 1 },
        tags: ['anxiety'],
      },
      {
        id: 'E14_A3',
        text: 'Take it personally',
        effects: { connection: -2, anxiety: 2 },
        tags: ['anxiety'],
      },
    ],
  },
  {
    id: 'E15',
    title: 'Motivation Dip',
    description: 'You don\'t feel like doing anything today.',
    category: 'negative',
    weight: { high: 1, medium: 2, low: 3 },
    actions: [
      {
        id: 'E15_A1',
        text: 'Do one small thing',
        effects: { happiness: 1, anxiety: -1 },
        tags: ['happiness'],
      },
      {
        id: 'E15_A2',
        text: 'Rest without guilt',
        effects: { anxiety: -1 },
        tags: ['anxiety'],
      },
      {
        id: 'E15_A3',
        text: 'Feel bad about it',
        effects: { anxiety: 2, happiness: -1 },
        tags: ['anxiety'],
      },
    ],
  },

  // ADDITIONAL EVENTS
  {
    id: 'E16',
    title: 'Old Photo',
    description: 'You find an old photo from happier times.',
    category: 'neutral',
    weight: { high: 2, medium: 3, low: 2 },
    actions: [
      {
        id: 'E16_A1',
        text: 'Smile at the memory',
        effects: { happiness: 2 },
        tags: ['happiness'],
      },
      {
        id: 'E16_A2',
        text: 'Reach out to someone from that time',
        effects: { connection: 2 },
        tags: ['connection'],
      },
      {
        id: 'E16_A3',
        text: 'Feel nostalgic and sad',
        effects: { anxiety: 1, happiness: -1 },
        tags: ['anxiety'],
      },
    ],
  },
  {
    id: 'E17',
    title: 'Rainy Day',
    description: 'Rain patters against your window.',
    category: 'neutral',
    weight: { high: 2, medium: 3, low: 2 },
    actions: [
      {
        id: 'E17_A1',
        text: 'Enjoy the cozy atmosphere',
        effects: { happiness: 1, anxiety: -1 },
        tags: ['happiness'],
      },
      {
        id: 'E17_A2',
        text: 'Feel trapped inside',
        effects: { anxiety: 1 },
        tags: ['anxiety'],
      },
      {
        id: 'E17_A3',
        text: 'Listen to rain sounds',
        effects: { anxiety: -1 },
        tags: ['anxiety'],
      },
    ],
  },
  {
    id: 'E18',
    title: 'Creative Spark',
    description: 'You feel a sudden urge to create something.',
    category: 'positive',
    weight: { high: 3, medium: 2, low: 1 },
    actions: [
      {
        id: 'E18_A1',
        text: 'Start a small project',
        effects: { happiness: 3 },
        tags: ['happiness'],
      },
      {
        id: 'E18_A2',
        text: 'Sketch or doodle',
        effects: { happiness: 2, anxiety: -1 },
        tags: ['happiness'],
      },
      {
        id: 'E18_A3',
        text: 'Ignore the feeling',
        effects: { happiness: -1 },
        tags: ['anxiety'],
      },
    ],
  },
  {
    id: 'E19',
    title: 'Body Discomfort',
    description: 'Your body feels tense and uncomfortable.',
    category: 'negative',
    weight: { high: 1, medium: 2, low: 3 },
    actions: [
      {
        id: 'E19_A1',
        text: 'Do some stretches',
        effects: { happiness: 1, anxiety: -2 },
        tags: ['happiness'],
      },
      {
        id: 'E19_A2',
        text: 'Take a warm shower',
        effects: { anxiety: -1, happiness: 1 },
        tags: ['happiness'],
      },
      {
        id: 'E19_A3',
        text: 'Ignore it',
        effects: { anxiety: 2 },
        tags: ['anxiety'],
      },
    ],
  },
  {
    id: 'E20',
    title: 'Unexpected Kindness',
    description: 'Someone does something unexpectedly kind for you.',
    category: 'positive',
    weight: { high: 3, medium: 2, low: 1 },
    actions: [
      {
        id: 'E20_A1',
        text: 'Thank them warmly',
        effects: { connection: 3, happiness: 2 },
        tags: ['connection', 'happiness'],
      },
      {
        id: 'E20_A2',
        text: 'Feel grateful',
        effects: { happiness: 2, connection: 1 },
        tags: ['happiness'],
      },
      {
        id: 'E20_A3',
        text: 'Wonder why they did it',
        effects: { anxiety: 1 },
        tags: ['anxiety'],
      },
    ],
  },
];
