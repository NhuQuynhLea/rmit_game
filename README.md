# Echoes in the Room - Vanilla JS Version

**A narrative game confronting the silent epidemic of mental health struggles and loneliness in modern society.**
YOUTUBE LINK: https://youtu.be/3V1RoDRSh5I
---

## 🚨 The Critical Issue We're Addressing

**Mental health is a global crisis that affects millions, yet remains largely invisible:**

- **1 in 5 adults** experience mental illness each year
- **Loneliness and isolation** have reached epidemic levels, especially post-pandemic
- **Suicide** is the 2nd leading cause of death among young adults aged 15-29
- **45% of people** with mental health conditions don't seek help due to stigma
- **Social disconnection** increases mortality risk by 29% - comparable to smoking 15 cigarettes a day

Despite these staggering statistics, mental health remains stigmatized, misunderstood, and underfunded. People suffering in silence often don't realize they're not alone, and society lacks the tools to recognize and respond to these invisible struggles.

## 💡 Why This Game Matters

**"Echoes in the Room" exists to break the silence.**

This interactive experience is designed to:

1. **Raise Awareness**: Make the invisible visible by simulating the daily reality of living with mental health challenges
2. **Build Empathy**: Help players understand what it feels like to navigate life with anxiety, depression, and loneliness
3. **Reduce Stigma**: Normalize conversations about mental health through accessible, engaging gameplay
4. **Educate**: Provide evidence-based information about mental health conditions and coping strategies
5. **Inspire Action**: Encourage players to check in on themselves and others, and seek help when needed

**This isn't just a game - it's a tool for social change.** Every playthrough is an opportunity to understand, to connect, and to recognize that mental health matters.

## 🎮 How to Play

### Game Overview

You'll experience **7 days** in the life of someone navigating mental health challenges. Each day consists of:

1. **Morning Phase**: Face daily situations and make choices
2. **Night Phase**: Reflect on your day through "echoes" (intrusive thoughts or memories)
3. **Learning Phase**: Discover real mental health facts and statistics

### Your Emotional State

Track three core emotions that shape your experience:

- **💛 Happiness**: Your sense of joy, contentment, and positive outlook
- **💙 Connection**: Your social bonds, relationships, and sense of belonging
- **💜 Anxiety**: Your stress levels, worry, and mental tension

These emotions combine to create your **Mental Balance Index (MBI)**, which determines:
- What events you encounter
- How challenging your days become
- Which ending you'll reach

### Making Choices

- Each morning, you'll face a **situation** with **2-3 possible responses**
- Your choices have **immediate emotional consequences** (shown as +/- indicators)
- Some choices include **interactive mini-games**:
  - **Breathing Exercise**: Calm your anxiety through guided breathing
  - **Coffee Making**: Find mindfulness in routine tasks
  - **Journaling**: Process your thoughts through writing

### Night Reflections

- At night, **"echoes"** surface - thoughts, memories, or worries
- Choose how to **respond** to these echoes
- Your responses affect your emotional state and shape tomorrow

### Endings

After 7 days, you'll reach one of **multiple endings** based on your Mental Balance Index:
- **Hopeful endings**: High MBI (balanced emotions, positive outlook)
- **Struggling endings**: Medium MBI (ongoing challenges, seeking help)
- **Crisis endings**: Low MBI (severe distress, urgent need for support)

**Every ending includes resources and hope** - because recovery is always possible.

## 🎯 The Social Impact

This game tackles one of society's most pressing yet overlooked crises. By playing, you're:

- **Experiencing** what millions face daily but rarely discuss
- **Learning** to recognize signs of mental health struggles in yourself and others
- **Contributing** to a culture that values mental health as much as physical health
- **Challenging** the stigma that prevents people from seeking help

**Mental health is not a personal failing - it's a human experience.** This game helps us understand that truth.

## Features

- **Pure Vanilla JavaScript**: No frameworks or build tools required
- **Modular Architecture**: Organized into reusable ES6 modules
- **Local Storage**: Save your progress automatically
- **Mental Health Awareness**: Educational content about mental health
- **Interactive Minigames**: Breathing exercises, journaling, and more

## Project Structure

```
vanilla-game/
├── index.html              # Main HTML file
├── styles/
│   └── main.css           # All styles
├── js/
│   ├── app.js             # Main application entry point
│   ├── config/            # Game configuration
│   │   ├── constants.js
│   │   ├── events.js
│   │   ├── echoes.js
│   │   ├── endings.js
│   │   └── factCards.js
│   ├── core/              # Core game logic
│   │   ├── GameState.js
│   │   ├── EmotionEngine.js
│   │   ├── EventSelector.js
│   │   └── EchoGenerator.js
│   ├── utils/             # Utility functions
│   │   └── storage.js
│   └── components/        # UI components
│       ├── ui/
│       │   ├── Button.js
│       │   ├── EmotionMeter.js
│       │   ├── EventCard.js
│       │   ├── EchoCard.js
│       │   └── FactCard.js
│       ├── minigames/
│       │   ├── BreathingGame.js
│       │   ├── CoffeeGame.js
│       │   └── JournalingGame.js
│       └── screens/
│           ├── WelcomeScreen.js
│           ├── IntroScreen.js
│           ├── MorningScreen.js
│           ├── NightScreen.js
│           └── EndingScreen.js
└── public/                # Static assets (images)
```

## How to Run

### Option 1: Local Server (Recommended)

Since this uses ES6 modules, you need to serve it through a local server:

**Using Python:**
```bash
# Python 3
cd vanilla-game
python -m http.server 8000

# Then open http://localhost:8000 in your browser
```

**Using Node.js (http-server):**
```bash
# Install http-server globally
npm install -g http-server

# Run server
cd vanilla-game
http-server -p 8000

# Then open http://localhost:8000 in your browser
```

**Using VS Code Live Server:**
1. Install the "Live Server" extension
2. Right-click on `index.html`
3. Select "Open with Live Server"

### Option 2: Direct File Access

Some modern browsers support ES6 modules from `file://` protocol, but this is not recommended due to CORS restrictions.

## Game Mechanics

### Emotion System
- **Happiness**: Represents joy and contentment
- **Connection**: Represents social bonds and relationships
- **Anxiety**: Represents stress and worry

### Mental Balance Index (MBI)
- Calculated as: `Happiness + Connection - Anxiety`
- Affects which events you encounter
- Determines your ending

### Daily Cycle
1. **Morning**: Make choices that affect your emotions
2. **Night**: Reflect on your day through "echoes"
3. **Fact Card**: Learn about mental health

## Customization

### Adding New Events

Edit `js/config/events.js`:

```javascript
{
  id: 'E21',
  title: 'Your Event Title',
  description: 'Event description',
  category: 'positive', // or 'neutral', 'negative'
  weight: { high: 3, medium: 2, low: 1 },
  actions: [
    {
      id: 'E21_A1',
      text: 'Action text',
      effects: { happiness: 1, connection: 0, anxiety: -1 },
      tags: ['happiness'],
    },
    // More actions...
  ],
}
```

### Adding New Echoes

Edit `js/config/echoes.js`:

```javascript
{
  id: 'ECH_NEW01',
  tag: 'happiness', // or 'connection', 'anxiety'
  tone: 'positive', // or 'negative', 'neutral'
  message: 'Your echo message',
  responses: [
    {
      id: 'ECH_NEW01_R1',
      text: 'Response text',
      effects: { happiness: 1 },
      tone: 'positive',
    },
    // More responses...
  ],
}
```

### Styling

All styles are in `styles/main.css`. The design uses:
- CSS custom properties for colors
- Utility classes for common patterns
- Responsive design with media queries

## Browser Support

- Chrome/Edge: ✅ Full support
- Firefox: ✅ Full support
- Safari: ✅ Full support (14+)
- Opera: ✅ Full support

Requires ES6 module support.

## Mental Health Resources

If you or someone you know is struggling:

- **988 Suicide & Crisis Lifeline** (US): Call or text 988
- **Crisis Text Line**: Text HOME to 741741
- **International Association for Suicide Prevention**: https://www.iasp.info/resources/Crisis_Centres/

## License

This is an educational project about mental health awareness.

## Credits

- Game Design: Mental health awareness initiative
- Statistics: Australian mental health data
- Built with: Pure vanilla JavaScript, HTML5, and CSS3
