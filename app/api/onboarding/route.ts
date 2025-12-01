import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// Demo user ID for MVP - replace with real auth later
const DEMO_USER_ID = 'demo-user-1'

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const {
      archetypes,
      identityStatement,
      primaryDomain,
      satisfaction,
    } = body as {
      archetypes: string[]
      identityStatement: string
      primaryDomain: string
      satisfaction?: number
    }

    const userId = DEMO_USER_ID

    // 2. Upsert UserIdentity
    await prisma.userIdentity.upsert({
      where: { userId },
      update: {
        archetypes: JSON.stringify(archetypes),
        identityStatement,
      },
      create: {
        userId,
        archetypes: JSON.stringify(archetypes),
        identityStatement,
      },
    })

    // 3. Upsert VisionProfile
    await prisma.visionProfile.upsert({
      where: { userId },
      update: {
        primaryDomain,
        satisfaction: satisfaction ?? null,
      },
      create: {
        userId,
        primaryDomain,
        satisfaction: satisfaction ?? null,
      },
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Onboarding error:', error)
    return NextResponse.json(
      { error: 'Failed to save onboarding data' },
      { status: 500 },
    )
  }
}
