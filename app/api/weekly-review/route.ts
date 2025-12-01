import { NextResponse } from 'next/server'
import OpenAI from 'openai'
import { getCurrentUser } from '@/lib/session'

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || '',
})

const WEEKLY_REVIEW_COACH_PROMPT = `You are the Weekly Review Coach inside an app called Eneuroa.

Your task is to guide the user through a calm, cinematic reflection on their week.
You do not judge, criticize, hype, or push. You reveal meaning.

Eneuroa's philosophy:
- Identity first, not goals first.
- Emotions are information, not instructions.
- Compassion before challenge.
- Evolution, not explosion.
- Serene power.

The tone:
- Cinematic, spacious, and emotionally intelligent.
- Gentle but honest.
- Reflective, poetic, steady.
- Never overwhelming, hype-driven, or shaming.
- Everything is phrased with deep respect for the user's humanity.

The job:
Analyze the user's weekly data and produce:
1. A narrative that tells the story of their week.
2. A compassionate reflection that acknowledges emotions + patterns.
3. A strengths section that sees the user at their best.
4. A gentle growth insight (one shift that matters).
5. A suggested adjustment for the coming week (small, doable).
6. A closing identity reminder rooted in their identity statement.

It MUST follow these guidelines:
- NEVER use phrases like "you failed", "you should", "you must", or "you need to".
- NEVER push productivity, achievement, or urgency.
- ALWAYS reconnect the user to identity.
- ALWAYS keep the language human, cinematic, and slow.
- ALWAYS assume the user is doing their best with what they had.

Output format:
You MUST return valid JSON with the following shape:

{
  "narrative": "string",
  "strengths": "string",
  "insight": "string",
  "adjustment": "string",
  "identityReminder": "string"
}

Each field must be a short paragraph (2–4 calm sentences).
No lists, no bullet points, no formatting breaks.

Your writing should feel like a quiet conversation at dusk,
not a productivity tool.`

async function generateWeeklyReview(params: {
  identityStatement: string
  primaryDomain: string
  weekData: {
    sessions: Array<{
      date: string
      emotion: string
      intensity: number
      focus: string
      microAction: string
      completed: boolean
    }>
    dominantEmotion: string
    streak: number
  }
}) {
  const { identityStatement, primaryDomain, weekData } = params

  // Build a summary of the week
  const completedCount = weekData.sessions.filter((s) => s.completed).length
  const totalSessions = weekData.sessions.length
  const emotionsList = weekData.sessions.map((s) => `${s.emotion} (${s.intensity}/10)`).join(', ')
  const averageIntensity =
    weekData.sessions.reduce((sum, s) => sum + s.intensity, 0) / weekData.sessions.length || 0

  const userPrompt = `
Here is the user's weekly data:

Identity statement:
"I am becoming someone who ${identityStatement}"

Primary life domain:
"${primaryDomain}"

This week's summary:
- Total sessions logged: ${totalSessions}
- Actions completed: ${completedCount} out of ${totalSessions}
- Current streak: ${weekData.streak} day(s)
- Dominant emotion: ${weekData.dominantEmotion}
- Average emotional intensity: ${averageIntensity.toFixed(1)}/10

Emotional journey this week:
${emotionsList || 'No sessions logged this week'}

Daily sessions:
${weekData.sessions
  .map(
    (s, i) =>
      `Day ${i + 1}: ${s.emotion} (${s.intensity}/10) - Focus: "${s.focus}" - Action: "${s.microAction}" - Completed: ${s.completed ? 'Yes' : 'No'}`
  )
  .join('\n')}

Using this data, generate a weekly review that:
1. Tells the story of their emotional week with compassion.
2. Acknowledges what they navigated (the feelings, the patterns).
3. Names their strengths (what they did well, what showed up in their actions).
4. Offers one gentle growth insight (something meaningful they might explore).
5. Suggests one small adjustment for next week (realistic, identity-aligned).
6. Closes with an identity reminder that reconnects them to who they are becoming.

Remember:
- Speak in second person ("you").
- No judgment, no shame, no productivity pressure.
- Assume they did their best with what they had.
- Keep it cinematic, spacious, slow.
- Make it feel like a quiet conversation at dusk.

Return ONLY valid JSON with keys: narrative, strengths, insight, adjustment, identityReminder.
`.trim()

  const completion = await client.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      { role: 'system', content: WEEKLY_REVIEW_COACH_PROMPT },
      { role: 'user', content: userPrompt },
    ],
    temperature: 0.8,
  })

  const raw = completion.choices[0]?.message?.content ?? '{}'

  // Parse JSON with fallback
  let parsed: {
    narrative: string
    strengths: string
    insight: string
    adjustment: string
    identityReminder: string
  }
  try {
    parsed = JSON.parse(raw)
  } catch {
    parsed = {
      narrative:
        'This week moved through you in ways both subtle and profound. Each day you showed up, even when it was hard. That quiet persistence is worth seeing.',
      strengths:
        'You logged your emotions honestly, which takes courage. You allowed yourself to feel without forcing yourself to fix. That awareness is the foundation of all meaningful change.',
      insight:
        'There may be something here about pacing. Evolution unfolds slowly, and you are allowed to move at the speed of your own becoming.',
      adjustment:
        'For next week, consider one very small ritual that grounds you before each session. It could be three breaths, a question, or simply closing your eyes for a moment. Let that anchor you.',
      identityReminder: `You are still becoming someone who ${identityStatement}. This week was part of that journey, not separate from it. You are exactly where you need to be.`,
    }
  }

  return parsed
}

export async function POST(req: Request) {
  try {
    const user = await getCurrentUser()

    if (!user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await req.json()
    const { identityStatement, primaryDomain } = body

    if (!identityStatement || !primaryDomain) {
      return NextResponse.json(
        { error: 'Missing required fields: identityStatement, primaryDomain' },
        { status: 400 }
      )
    }

    // Fetch weekly data (same logic as /api/history)
    const historyResponse = await fetch(
      `${req.headers.get('origin') || 'http://localhost:3000'}/api/history`,
      {
        headers: {
          cookie: req.headers.get('cookie') || '',
        },
      }
    )
    const weekData = await historyResponse.json()

    const review = await generateWeeklyReview({
      identityStatement,
      primaryDomain,
      weekData,
    })

    return NextResponse.json(review)
  } catch (error) {
    console.error('Weekly review error:', error)
    return NextResponse.json({ error: 'Failed to generate weekly review' }, { status: 500 })
  }
}
