import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getCurrentUser } from '@/lib/session'

export async function POST(req: Request) {
  try {
    const user = await getCurrentUser()

    if (!user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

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

    const userId = user.id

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
