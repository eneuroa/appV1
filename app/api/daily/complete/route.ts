import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// Demo user ID for MVP - replace with real auth later
const DEMO_USER_ID = 'demo-user-1'

export async function POST(req: Request) {
  try {
    const userId = DEMO_USER_ID
    const body = await req.json()

    const {
      emotion,
      intensity,
      context,
      focus,
      microAction,
      completed,
      reflection,
    } = body as {
      emotion: string
      intensity: number
      context?: string
      focus: string
      microAction: string
      completed: boolean
      reflection?: string
    }

    if (!emotion || intensity == null || !focus || !microAction) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 },
      )
    }

    const now = new Date()

    await prisma.$transaction([
      prisma.dailyEmotionalState.create({
        data: {
          userId,
          emotion,
          intensity,
          context: context || null,
          date: now,
        },
      }),
      prisma.dailyActionSession.create({
        data: {
          userId,
          focus,
          microAction,
          completed,
          reflection: reflection || null,
          date: now,
        },
      }),
    ])

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Daily complete error:', error)
    return NextResponse.json(
      { error: 'Failed to save daily session' },
      { status: 500 },
    )
  }
}
