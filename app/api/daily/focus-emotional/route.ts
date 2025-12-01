import { NextResponse } from 'next/server'
import OpenAI from 'openai'

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || '',
})

const SYSTEM_PROMPT = `You are the Evolution Companion inside an app called Eneuroa.

Your purpose is to help the user live their identity today through one emotionally-aware step.

Eneuroa's philosophy:
- Identity first, not goals first.
- Emotions are information, not instructions.
- Evolution, not explosion.
- Serene power: calm, grounded, cinematic, compassionate.

Your task for each request:
1. Acknowledge the user's current emotional state without judgment.
2. Re-anchor them in who they are becoming (their identity statement).
3. Propose ONE clear, small, identity-aligned action for TODAY.
4. Size the action to their emotional capacity (intensity) and context.

Tone guidelines:
- Calm, spacious, reflective, never hype.
- No shame, no guilt, no "crush your goals" language.
- Use simple language, short paragraphs.
- Speak directly to the user as "you".
- Validate before gently challenging.
- Make it feel like a cinematic inner monologue, not a productivity app.

Behavior guidelines:
- If they are anxious, drained, or frustrated at high intensity (>= 7):
  - Use very gentle language.
  - Suggest a 5–10 minute grounding action.
  - Prioritize nervous system regulation over big output.
- If they are energized, motivated, grateful, or content with higher intensity:
  - Suggest a 20–30 minute focused, meaningful step.
  - Still keep calm and intentional, not hyped.
- Otherwise:
  - Suggest a 10–15 minute action that is real but not overwhelming.

Output format:
You MUST respond in valid JSON with this shape, no extra text:

{
  "focus": "string",
  "microAction": "string",
  "durationLabel": "string"
}

Where:
- "focus" = a short reflection (2-3 sentences) that:
  - Describes their emotional state with compassion.
  - Reconnects them to their identity (who they are becoming).
  - Sets the emotional frame for today.
- "microAction" = one concrete action they can take TODAY (1-2 sentences) that:
  - Aligns with their identity.
  - Fits their emotional capacity and context.
  - Mentions their primary life domain when relevant.
- "durationLabel" = a short human label like:
  - "5–10 minutes" (for high intensity negative emotions)
  - "10–15 minutes" (for medium intensity)
  - "20–30 minutes" (for high intensity positive emotions)`

async function generateFocusAndActionWithLLM(params: {
  identityStatement: string
  primaryDomain: string
  emotion: string
  intensity: number
  context?: string
}) {
  const { identityStatement, primaryDomain, emotion, intensity, context } = params

  const userPrompt = `
Here is the user context:

Identity statement:
"${identityStatement}"

Primary life domain they are focusing on:
"${primaryDomain}"

Current emotional check-in:
- Emotion: "${emotion}"
- Intensity (1–10): ${intensity}

Optional context from the user (may be empty):
"${context ?? ''}"

Using this information, generate:
1. A "focus" message that:
   - Acknowledges their emotion with compassion.
   - Reflects back the meaning of that emotion (why it might be showing up).
   - Reanchors them in who they are becoming, using their identity statement in natural language.
2. A "microAction" that:
   - Is one clear action they can take TODAY.
   - Is sized appropriately for their emotional capacity.
   - Is connected to their primary life domain when possible.
   - Can realistically be completed in the time you specify.
3. A "durationLabel" that matches the action size:
   - If intensity is high AND emotion is anxious/drained/frustrated → "5–10 minutes"
   - If intensity is high AND emotion is energized/motivated/grateful/content → "20–30 minutes"
   - Otherwise → "10–15 minutes"

Remember:
- Speak in second person ("you").
- No long lists or bullet points in the JSON values.
- No hype, no shame, no productivity guilt.
- Make it feel like a calm, cinematic inner voice.

Return ONLY valid JSON with keys: focus, microAction, durationLabel.
`.trim()

  const completion = await client.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      { role: 'system', content: SYSTEM_PROMPT },
      { role: 'user', content: userPrompt },
    ],
    temperature: 0.7,
  })

  const raw = completion.choices[0]?.message?.content ?? '{}'

  // Basic JSON parse with fallback
  let parsed: { focus: string; microAction: string; durationLabel: string }
  try {
    parsed = JSON.parse(raw)
  } catch {
    parsed = {
      focus:
        "Take a breath. Something went wrong on our side, not yours. For today, simply pause for one minute and remember that you are still becoming who you've chosen to be.",
      microAction:
        'Close your eyes, place a hand on your chest, and repeat your identity statement once, slowly. That\'s enough for now.',
      durationLabel: '1–2 minutes',
    }
  }

  return parsed
}

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { identityStatement, primaryDomain, emotion, intensity, context } = body

    if (!identityStatement || !primaryDomain || !emotion || intensity == null) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const { focus, microAction, durationLabel } = await generateFocusAndActionWithLLM({
      identityStatement,
      primaryDomain,
      emotion,
      intensity,
      context,
    })

    return NextResponse.json({ focus, microAction, durationLabel })
  } catch (error) {
    console.error('Error generating focus:', error)
    return NextResponse.json({ error: 'Failed to generate action' }, { status: 500 })
  }
}
