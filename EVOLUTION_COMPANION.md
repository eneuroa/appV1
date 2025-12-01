# Evolution Companion AI

The Evolution Companion is Eneuroa's AI-powered guidance system that helps users live their identity through emotionally-aware, calibrated actions.

## How It Works

When a user completes their emotional check-in on the `/today` page, the Evolution Companion:

1. **Receives user context:**
   - Identity statement
   - Primary domain (Health, Money, Relationships, etc.)
   - Current emotion (Anxious, Peaceful, Frustrated, etc.)
   - Intensity (1-10)
   - Optional context

2. **Generates personalized guidance:**
   - A compassionate reflection that acknowledges their emotional state
   - Re-anchors them in their identity
   - Proposes ONE small, identity-aligned action for today
   - Calibrates action size to their emotional capacity

3. **Returns JSON response:**
   ```json
   {
     "focus": "Your reflection here...",
     "microAction": "Your action here..."
   }
   ```

## Philosophy

The Evolution Companion embodies Eneuroa's core principles:

- **Identity first, not goals first** - Every suggestion reconnects to who they're becoming
- **Emotions are information, not instructions** - Validates feelings without being controlled by them
- **Evolution, not explosion** - Suggests small, sustainable steps
- **Serene power** - Calm, grounded, compassionate tone

## Behavior Guidelines

### High Intensity Negative Emotions (≥7)
- Anxious, Frustrated, Overwhelmed at 7-10
- Suggests 5-10 minute grounding actions
- Prioritizes nervous system regulation
- Extremely gentle language

### High Intensity Positive Emotions (≥7)
- Energized, Hopeful, Content at 7-10
- Suggests 20-30 minute focused actions
- Channels momentum intentionally
- Still calm, not hyped

### Medium Intensity (4-7)
- Suggests 10-15 minute balanced actions
- Real but not overwhelming

### Low Intensity (1-3)
- Suggests very small, gentle actions
- Prioritizes presence over productivity

## API Setup

### Required Environment Variable

Add your OpenAI API key to `.env`:

```bash
OPENAI_API_KEY=sk-proj-...
```

Get your API key at: https://platform.openai.com/api-keys

### API Endpoint

**POST** `/api/daily/focus-emotional`

**Request Body:**
```json
{
  "identityStatement": "leads with calm strength",
  "primaryDomain": "Health",
  "emotion": "Anxious",
  "intensity": 7,
  "context": "Big presentation tomorrow"
}
```

**Response:**
```json
{
  "focus": "Your anxious feeling at a 7 is your body asking for safety. You are still becoming someone who leads with calm strength, even when the stakes feel high. Today, let's ground first, then prepare.",
  "microAction": "Take 5 minutes to do box breathing (4 counts in, 4 hold, 4 out, 4 hold). Then write down one thing you can control about tomorrow's presentation."
}
```

## Model

Uses **GPT-4o Mini** (`gpt-4o-mini`) for:
- Fast, cost-effective responses
- Nuanced emotional intelligence
- Consistent tone matching
- Context-aware personalization
- Reliable JSON output
- Graceful fallback on parsing errors

## Testing

To test the Evolution Companion locally:

1. Add your API key to `.env`
2. Start the dev server: `npm run dev`
3. Complete onboarding at `http://localhost:3000/onboarding`
4. Go to `/today` and select an emotion
5. Click "Get My Action" to see AI-generated guidance

## Future Enhancements

- Conversation memory (remember past sessions)
- Domain-specific guidance templates
- Multi-day momentum tracking
- Custom identity archetypes integration
- Reflection analysis and insights
