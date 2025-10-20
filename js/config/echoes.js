// ============================================
// ECHO TEMPLATES (Night Routine)
// ============================================

export const ECHO_TEMPLATES = [
  // HAPPINESS ECHOES
  {
    id: 'ECH_H01',
    tag: 'happiness',
    tone: 'positive',
    message: 'Today felt a little lighter than yesterday.',
    responses: [
      {
        id: 'ECH_H01_R1',
        text: 'I\'m proud of that.',
        effects: { happiness: 1, anxiety: -1 },
        tone: 'positive',
      },
      {
        id: 'ECH_H01_R2',
        text: 'It won\'t last.',
        effects: { happiness: -1, anxiety: 2 },
        tone: 'negative',
      },
      {
        id: 'ECH_H01_R3',
        text: 'Maybe tomorrow will be even better.',
        effects: { happiness: 2 },
        tone: 'positive',
      },
    ],
  },
  {
    id: 'ECH_H02',
    tag: 'happiness',
    tone: 'positive',
    message: 'You actually smiled today. That counts for something.',
    responses: [
      {
        id: 'ECH_H02_R1',
        text: 'It does count.',
        effects: { happiness: 1 },
        tone: 'positive',
      },
      {
        id: 'ECH_H02_R2',
        text: 'It\'s not enough.',
        effects: { happiness: -1, anxiety: 1 },
        tone: 'negative',
      },
      {
        id: 'ECH_H02_R3',
        text: 'Small wins matter.',
        effects: { happiness: 2, anxiety: -1 },
        tone: 'positive',
      },
    ],
  },
  {
    id: 'ECH_H03',
    tag: 'happiness',
    tone: 'neutral',
    message: 'You tried something today, even if it was small.',
    responses: [
      {
        id: 'ECH_H03_R1',
        text: 'I did try.',
        effects: { happiness: 1 },
        tone: 'positive',
      },
      {
        id: 'ECH_H03_R2',
        text: 'But it wasn\'t enough.',
        effects: { anxiety: 1 },
        tone: 'negative',
      },
      {
        id: 'ECH_H03_R3',
        text: 'Tomorrow I\'ll try more.',
        effects: { happiness: 1, connection: 1 },
        tone: 'positive',
      },
    ],
  },

  // CONNECTION ECHOES
  {
    id: 'ECH_C01',
    tag: 'connection',
    tone: 'positive',
    message: 'You reached out today. That took courage.',
    responses: [
      {
        id: 'ECH_C01_R1',
        text: 'I\'m glad I did.',
        effects: { connection: 2, happiness: 1 },
        tone: 'positive',
      },
      {
        id: 'ECH_C01_R2',
        text: 'They probably didn\'t care.',
        effects: { connection: -1, anxiety: 2 },
        tone: 'negative',
      },
      {
        id: 'ECH_C01_R3',
        text: 'I\'ll keep trying.',
        effects: { connection: 1 },
        tone: 'positive',
      },
    ],
  },
  {
    id: 'ECH_C02',
    tag: 'connection',
    tone: 'negative',
    message: 'You could\'ve texted them back, but you didn\'t.',
    responses: [
      {
        id: 'ECH_C02_R1',
        text: 'I\'ll try tomorrow.',
        effects: { connection: 1 },
        tone: 'positive',
      },
      {
        id: 'ECH_C02_R2',
        text: 'They wouldn\'t care anyway.',
        effects: { connection: -1, anxiety: 2 },
        tone: 'negative',
      },
      {
        id: 'ECH_C02_R3',
        text: 'I was overwhelmed.',
        effects: { anxiety: -1 },
        tone: 'neutral',
      },
    ],
  },
  {
    id: 'ECH_C03',
    tag: 'connection',
    tone: 'neutral',
    message: 'People care about you, even when it doesn\'t feel like it.',
    responses: [
      {
        id: 'ECH_C03_R1',
        text: 'I know they do.',
        effects: { connection: 2, happiness: 1 },
        tone: 'positive',
      },
      {
        id: 'ECH_C03_R2',
        text: 'Do they really?',
        effects: { connection: -1, anxiety: 1 },
        tone: 'negative',
      },
      {
        id: 'ECH_C03_R3',
        text: 'I should remind myself of that.',
        effects: { connection: 1, anxiety: -1 },
        tone: 'positive',
      },
    ],
  },
  {
    id: 'ECH_C04',
    tag: 'connection',
    tone: 'negative',
    message: 'The silence feels heavier when you\'re alone.',
    responses: [
      {
        id: 'ECH_C04_R1',
        text: 'I can reach out tomorrow.',
        effects: { connection: 1 },
        tone: 'positive',
      },
      {
        id: 'ECH_C04_R2',
        text: 'No one would answer.',
        effects: { connection: -2, anxiety: 2 },
        tone: 'negative',
      },
      {
        id: 'ECH_C04_R3',
        text: 'It\'s okay to be alone sometimes.',
        effects: { anxiety: -1 },
        tone: 'neutral',
      },
    ],
  },

  // ANXIETY ECHOES
  {
    id: 'ECH_A01',
    tag: 'anxiety',
    tone: 'negative',
    message: 'You wasted the whole day again.',
    responses: [
      {
        id: 'ECH_A01_R1',
        text: 'I\'m trying my best.',
        effects: { anxiety: -1 },
        tone: 'positive',
      },
      {
        id: 'ECH_A01_R2',
        text: 'You\'re right.',
        effects: { anxiety: 2, happiness: -1 },
        tone: 'negative',
      },
      {
        id: 'ECH_A01_R3',
        text: 'Rest is not wasted time.',
        effects: { anxiety: -2, happiness: 1 },
        tone: 'positive',
      },
    ],
  },
  {
    id: 'ECH_A02',
    tag: 'anxiety',
    tone: 'negative',
    message: 'What if you\'re not good enough?',
    responses: [
      {
        id: 'ECH_A02_R1',
        text: 'I am enough.',
        effects: { anxiety: -2, happiness: 1 },
        tone: 'positive',
      },
      {
        id: 'ECH_A02_R2',
        text: 'I\'m probably not.',
        effects: { anxiety: 3, happiness: -2 },
        tone: 'negative',
      },
      {
        id: 'ECH_A02_R3',
        text: 'I\'m learning and growing.',
        effects: { anxiety: -1, happiness: 1 },
        tone: 'positive',
      },
    ],
  },
  {
    id: 'ECH_A03',
    tag: 'anxiety',
    tone: 'negative',
    message: 'Everything feels too much right now.',
    responses: [
      {
        id: 'ECH_A03_R1',
        text: 'I can take it one step at a time.',
        effects: { anxiety: -2 },
        tone: 'positive',
      },
      {
        id: 'ECH_A03_R2',
        text: 'I can\'t handle this.',
        effects: { anxiety: 3 },
        tone: 'negative',
      },
      {
        id: 'ECH_A03_R3',
        text: 'It\'s okay to feel overwhelmed.',
        effects: { anxiety: -1, happiness: 1 },
        tone: 'positive',
      },
    ],
  },
  {
    id: 'ECH_A04',
    tag: 'anxiety',
    tone: 'negative',
    message: 'You should have done more today.',
    responses: [
      {
        id: 'ECH_A04_R1',
        text: 'I did what I could.',
        effects: { anxiety: -1, happiness: 1 },
        tone: 'positive',
      },
      {
        id: 'ECH_A04_R2',
        text: 'I always fall short.',
        effects: { anxiety: 2, happiness: -1 },
        tone: 'negative',
      },
      {
        id: 'ECH_A04_R3',
        text: 'Progress isn\'t linear.',
        effects: { anxiety: -2 },
        tone: 'positive',
      },
    ],
  },
  {
    id: 'ECH_A05',
    tag: 'anxiety',
    tone: 'neutral',
    message: 'Tomorrow might be harder.',
    responses: [
      {
        id: 'ECH_A05_R1',
        text: 'Or it might be easier.',
        effects: { anxiety: -1, happiness: 1 },
        tone: 'positive',
      },
      {
        id: 'ECH_A05_R2',
        text: 'It probably will be.',
        effects: { anxiety: 2 },
        tone: 'negative',
      },
      {
        id: 'ECH_A05_R3',
        text: 'I\'ll face it when it comes.',
        effects: { anxiety: -1 },
        tone: 'neutral',
      },
    ],
  },
  {
    id: 'ECH_A06',
    tag: 'anxiety',
    tone: 'negative',
    message: 'Why is everything so hard for you?',
    responses: [
      {
        id: 'ECH_A06_R1',
        text: 'Everyone struggles differently.',
        effects: { anxiety: -2, happiness: 1 },
        tone: 'positive',
      },
      {
        id: 'ECH_A06_R2',
        text: 'Something must be wrong with me.',
        effects: { anxiety: 3, happiness: -2 },
        tone: 'negative',
      },
      {
        id: 'ECH_A06_R3',
        text: 'I\'m doing my best.',
        effects: { anxiety: -1 },
        tone: 'neutral',
      },
    ],
  },

  // MIXED ECHOES
  {
    id: 'ECH_M01',
    tag: 'happiness',
    tone: 'neutral',
    message: 'You felt something good today, even if just for a moment.',
    responses: [
      {
        id: 'ECH_M01_R1',
        text: 'I want to feel that more often.',
        effects: { happiness: 2 },
        tone: 'positive',
      },
      {
        id: 'ECH_M01_R2',
        text: 'It won\'t last.',
        effects: { anxiety: 1 },
        tone: 'negative',
      },
      {
        id: 'ECH_M01_R3',
        text: 'I\'ll hold onto that feeling.',
        effects: { happiness: 1, anxiety: -1 },
        tone: 'positive',
      },
    ],
  },
  {
    id: 'ECH_M02',
    tag: 'connection',
    tone: 'neutral',
    message: 'You thought about reaching out, but didn\'t.',
    responses: [
      {
        id: 'ECH_M02_R1',
        text: 'Next time I will.',
        effects: { connection: 1 },
        tone: 'positive',
      },
      {
        id: 'ECH_M02_R2',
        text: 'I never do.',
        effects: { connection: -1, anxiety: 1 },
        tone: 'negative',
      },
      {
        id: 'ECH_M02_R3',
        text: 'It\'s okay to take my time.',
        effects: { anxiety: -1 },
        tone: 'neutral',
      },
    ],
  },
];
