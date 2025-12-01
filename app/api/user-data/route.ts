import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// Demo user ID for MVP - replace with real auth later
const DEMO_USER_ID = 'demo-user-1'

export async function GET() {
  try {
    const userId = DEMO_USER_ID

    const [identity, vision] = await Promise.all([
      prisma.userIdentity.findUnique({
        where: { userId },
      }),
      prisma.visionProfile.findUnique({
        where: { userId },
      }),
    ])

    if (!identity || !vision) {
      return NextResponse.json(
        { error: 'User identity or vision not found' },
        { status: 404 },
      )
    }

    return NextResponse.json({
      userId,
      identityStatement: identity.identityStatement,
      primaryDomain: vision.primaryDomain,
      archetypes: identity.archetypes
        ? JSON.parse(identity.archetypes)
        : [],
      satisfaction: vision.satisfaction,
    })
  } catch (error) {
    console.error('User data error:', error)
    return NextResponse.json(
      { error: 'Failed to load user data' },
      { status: 500 },
    )
  }
}
