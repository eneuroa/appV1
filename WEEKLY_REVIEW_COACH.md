# Weekly Review Coach

The Weekly Review Coach is Eneuroa's AI-powered reflection system that guides users through a calm, cinematic review of their week.

## Philosophy

The Review Coach does not judge, criticize, hype, or push. It reveals meaning.

It follows Eneuroa's core principles:
- **Identity first, not goals first** - Every reflection reconnects to who they're becoming
- **Emotions are information, not instructions** - Acknowledges patterns without judgment
- **Compassion before challenge** - Validates before gently suggesting growth
- **Evolution, not explosion** - Small, doable adjustments only
- **Serene power** - Calm, spacious, reflective tone

## Tone

The Review Coach writes like a quiet conversation at dusk:
- Cinematic, spacious, and emotionally intelligent
- Gentle but honest
- Reflective, poetic, steady
- Never overwhelming, hype-driven, or shaming
- Deep respect for the user's humanity

## What It Does

Analyzes the user's weekly data and produces:

1. **Narrative** - Tells the story of their emotional week with compassion
2. **Strengths** - Names what they brought, what showed up in their actions
3. **Insight** - One gentle growth insight (something meaningful to explore)
4. **Adjustment** - One small suggestion for next week (realistic, identity-aligned)
5. **Identity Reminder** - Reconnects them to who they are becoming

## Output Format

Returns JSON with this structure:

```json
{
  "narrative": "This week moved through you in ways both subtle and profound...",
  "strengths": "You logged your emotions honestly, which takes courage...",
  "insight": "There may be something here about pacing...",
  "adjustment": "For next week, consider one very small ritual...",
  "identityReminder": "You are still becoming someone who leads with calm strength..."
}
```

Each field is a short paragraph (2-4 calm sentences).
No lists, no bullet points, no formatting breaks.

## What It Analyzes

The Review Coach receives:
- Identity statement
- Primary domain
- Last 7 days of sessions:
  - Emotions logged (type + intensity)
  - Focus statements
  - Micro-actions
  - Completion status
- Dominant emotion
- Current streak
- Session completion rate

## Guardrails

The Review Coach **NEVER** uses:
- "You failed"
- "You should"
- "You must"
- "You need to"
- Productivity pressure
- Achievement language
- Urgency or hype

It **ALWAYS**:
- Reconnects to identity
- Keeps language human, cinematic, slow
- Assumes the user did their best with what they had
- Shows compassion before offering growth insights

## API Endpoint

**POST** `/api/weekly-review`

**Request Body:**
```json
{
  "userId": "demo-user-1",
  "identityStatement": "leads with calm strength",
  "primaryDomain": "Health"
}
```

**Response:**
```json
{
  "narrative": "string",
  "strengths": "string",
  "insight": "string",
  "adjustment": "string",
  "identityReminder": "string"
}
```

## UI Page

The Weekly Review is displayed at `/review` with:
- Staggered cinematic animations
- Different colored glows for each section (purple, green, amber, blue, pink)
- Glassmorphism cards
- Spacious typography
- "Continue Your Journey" CTA back to `/today`

## Model

Uses **GPT-4o Mini** with:
- Temperature: 0.8 (slightly higher for more natural, varied reflections)
- System prompt: Weekly Review Coach personality
- User prompt: Weekly data summary + analysis instructions
- Graceful fallback if JSON parsing fails

## Example Review

**Input:**
- Identity: "builds meaningful connections"
- Domain: "Relationships"
- 5 sessions logged
- 3 completed
- Dominant emotion: Anxious
- Average intensity: 6.2/10

**Output:**

**Narrative:**
"This week moved through you with a kind of careful attention. You showed up five times, feeling your way through anxiety that hovered around a 6. That consistency, even when your chest felt tight, is worth seeing."

**Strengths:**
"You didn't wait for the anxiety to pass before you acted. You named it, measured it, and still moved. That takes a particular kind of courage—the quiet kind that doesn't announce itself."

**Insight:**
"There may be something here about the gap between intention and completion. You began often, finished sometimes. Perhaps the actions themselves are asking to be smaller, or the timing more intentional."

**Adjustment:**
"For next week, before you choose an action, ask yourself: 'Can I truly complete this today, given how I feel right now?' Let that question shape what you commit to."

**Identity Reminder:**
"You are still becoming someone who builds meaningful connections. This week was part of that unfolding—not separate from it. Each session, completed or not, was you practicing what it means to show up."

## Access

- From `/history` page: "Weekly Review" button in header (gradient purple-to-blue)
- Direct URL: `/review`
- Automatically fetches user data + generates AI review on page load

## Future Enhancements

- Weekly email summaries
- Month-over-month emotional trends
- Shareable weekly reflections
- Comparison with past weeks
- Custom review cadence (bi-weekly, monthly)
