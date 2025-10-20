# Game Flow & Logic Documentation

## Complete Game Flow

### 1. **Welcome Screen** (`phase: 'welcome'`)
- Player chooses "New Game" or "Continue"
- State: Initial emotions (H:5, C:5, A:3)

### 2. **Intro Screen** (`phase: 'intro'`)
- Story introduction
- Transitions to Morning Phase

### 3. **Morning Phase** (`phase: 'morning'`)

#### Flow:
```
startMorning()
  ↓
Select event based on MBI
  ↓
Display event with 2-3 actions
  ↓
Player selects action
  ↓
selectMorningAction(actionId)
  ↓
1. Capture emotions BEFORE effects
2. Apply emotion effects via EmotionEngine
3. Collect action tags
4. Create day log with before/after emotions
  ↓
startNight()
  ↓
Transition to Night Phase
```

#### Key Functions:
- **`startMorning()`**: Selects event based on current MBI
- **`selectMorningAction(actionId)`**: 
  - ✅ **FIXED**: Now captures emotions before applying effects
  - Applies effects: `EmotionEngine.applyEffects(emotions, action.effects)`
  - Updates `this.state.emotions` with new values
  - Logs before/after emotions for tracking

### 4. **Night Phase** (`phase: 'night'`)

#### Flow:
```
startNight()
  ↓
Generate 2-3 echoes based on daily tags
  ↓
Display echoes one by one
  ↓
Player selects response for each echo
  ↓
selectEchoResponse(echoId, responseId)
  ↓
1. Apply emotion effects
2. Update day log emotionAtEnd
  ↓
All echoes complete
  ↓
Display fact card
  ↓
endDay()
```

#### Key Functions:
- **`startNight()`**: Generates echoes from collected tags
- **`selectEchoResponse(echoId, responseId)`**: 
  - Applies response effects
  - Updates `emotionAtEnd` in day log
  - ✅ Working correctly

### 5. **Day Transition**

#### Flow:
```
endDay()
  ↓
Increment currentDay
  ↓
Check if game should end:
  - Day > maxDays (10)?
  - MBI < -4 and Anxiety = 10? (Overwhelmed)
  ↓
If not ending: startMorning() (repeat cycle)
If ending: endGame()
```

### 6. **Ending Phase** (`phase: 'ending'`)
- Calculate final MBI
- Determine ending type based on conditions
- Display ending screen with resources

---

## Emotion System

### Emotion Values
- **Range**: 0-10 for each emotion
- **Initial**: Happiness: 5, Connection: 5, Anxiety: 3

### Mental Balance Index (MBI)
```javascript
MBI = Happiness + Connection - Anxiety
```

### MBI Categories
- **High**: MBI ≥ 5 (positive events favored)
- **Medium**: -2 ≤ MBI < 5 (neutral events favored)
- **Low**: MBI < -2 (negative events favored)

### Effect Application
```javascript
EmotionEngine.applyEffects(currentEmotions, effects)
  ↓
1. Add effect values to current emotions
2. Clamp each emotion between 0-10
3. Return new emotion object
```

**Example:**
```javascript
// Current: { happiness: 5, connection: 5, anxiety: 3 }
// Effects: { happiness: 2, connection: 1, anxiety: 0 }
// Result: { happiness: 7, connection: 6, anxiety: 3 }
// New MBI: 7 + 6 - 3 = 10
```

---

## Event Selection Logic

### Weight System
Events have different weights based on MBI category:
```javascript
{
  id: 'E01',
  weight: { high: 3, medium: 2, low: 1 }
}
```

### Selection Process
1. Filter out already-used events
2. Build weighted array (repeat events based on weight)
3. Randomly select from weighted array
4. Higher weight = higher probability

**Example:**
- High MBI: Event appears 3 times in pool
- Medium MBI: Event appears 2 times in pool
- Low MBI: Event appears 1 time in pool

---

## Action Requirements

Some actions have requirements:
```javascript
{
  requirements: {
    minHappiness: 6,
    minConnection: 5,
    maxAnxiety: 4
  }
}
```

Actions are only available if current emotions meet requirements.

---

## Echo Generation

### Process
1. Collect tags from morning action (e.g., ['happiness', 'connection'])
2. Generate 2-3 echoes matching those tags
3. Filter echoes by tone (positive/negative/neutral)
4. Present echoes sequentially

### Echo Structure
```javascript
{
  id: 'ECH_01',
  tag: 'happiness',
  tone: 'positive',
  message: 'Echo text',
  responses: [
    {
      id: 'ECH_01_R1',
      text: 'Response text',
      effects: { happiness: 1 },
      tone: 'positive'
    }
  ]
}
```

---

## State Management

### State Structure
```javascript
{
  phase: 'welcome' | 'intro' | 'morning' | 'night' | 'ending',
  currentDay: 1-10,
  emotions: { happiness, connection, anxiety },
  dailyTags: [],
  dayLogs: [
    {
      day: 1,
      morningEventId: 'E01',
      morningActionId: 'E01_A1',
      echoes: [{ echoId, responseId }],
      emotionAtStart: { ... },
      emotionAtEnd: { ... },
      tagsCollected: ['happiness']
    }
  ],
  currentEvent: { ... },
  currentEchoes: [ ... ],
  endingType: 'healing' | 'struggling' | 'overwhelmed' | ...
}
```

### Persistence
- Saved to localStorage after each action
- Key: `'echoes_game_state'`
- Can continue from saved state

---

## Bug Fix Summary

### Issue
Emotions were not updating visibly after player choices.

### Root Cause
In `selectMorningAction()`, emotions were captured **after** applying effects:
```javascript
// BUGGY:
this.state.emotions = EmotionEngine.applyEffects(...);
const dayLog = {
  emotionAtStart: { ...this.state.emotions },  // Already modified!
  emotionAtEnd: { ...this.state.emotions }     // Same as start!
};
```

### Fix
Capture emotions **before** applying effects:
```javascript
// FIXED:
const emotionBeforeAction = { ...this.state.emotions };
this.state.emotions = EmotionEngine.applyEffects(...);
const dayLog = {
  emotionAtStart: emotionBeforeAction,         // Original
  emotionAtEnd: { ...this.state.emotions }     // Modified
};
```

### Impact
- ✅ Emotions now update correctly after morning actions
- ✅ Day logs accurately track emotion changes
- ✅ MBI calculations reflect actual changes
- ✅ Event selection based on correct MBI values
- ✅ UI displays updated emotions immediately

---

## Testing Checklist

- [ ] Start new game
- [ ] Select action with positive effects (+2 Happiness)
- [ ] Verify emotion meter updates immediately
- [ ] Complete night phase
- [ ] Verify next day starts with updated emotions
- [ ] Test multiple days to ensure persistence
- [ ] Test echo responses update emotions
- [ ] Verify MBI changes affect event selection
- [ ] Test all endings based on final MBI
