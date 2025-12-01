import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getCurrentUser } from '@/lib/session'

export async function GET(request: Request) {
  try {
    const user = await getCurrentUser()

    if (!user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const userId = user.id
    // Get last 7 days of sessions
    const sevenDaysAgo = new Date()
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7)

    const emotionalStates = await prisma.dailyEmotionalState.findMany({
      where: {
        userId,
        date: { gte: sevenDaysAgo }
      },
      orderBy: { date: 'desc' },
      take: 7
    })

    const actionSessions = await prisma.dailyActionSession.findMany({
      where: {
        userId,
        date: { gte: sevenDaysAgo }
      },
      orderBy: { date: 'desc' },
      take: 7
    })

    // Combine into sessions
    const sessions = emotionalStates.map((state, index) => {
      const action = actionSessions[index]
      return {
        date: state.date,
        emotion: state.emotion,
        intensity: state.intensity,
        focus: action?.focus || '',
        microAction: action?.microAction || '',
        completed: action?.completed || false
      }
    })

    // Calculate dominant emotion
    const emotionCounts: Record<string, number> = {}
    emotionalStates.forEach(state => {
      emotionCounts[state.emotion] = (emotionCounts[state.emotion] || 0) + 1
    })
    const dominantEmotion = Object.keys(emotionCounts).length > 0
      ? Object.entries(emotionCounts).sort((a, b) => b[1] - a[1])[0][0]
      : 'None yet'

    // Calculate streak (simplified - consecutive days with sessions)
    let streak = 0
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    const allSessions = await prisma.dailyActionSession.findMany({
      where: { userId },
      orderBy: { date: 'desc' }
    })

    for (let i = 0; i < allSessions.length; i++) {
      const sessionDate = new Date(allSessions[i].date)
      sessionDate.setHours(0, 0, 0, 0)

      const expectedDate = new Date(today)
      expectedDate.setDate(today.getDate() - i)
      expectedDate.setHours(0, 0, 0, 0)

      if (sessionDate.getTime() === expectedDate.getTime()) {
        streak++
      } else {
        break
      }
    }

    return NextResponse.json({
      sessions,
      dominantEmotion,
      streak
    })
  } catch (error) {
    console.error('Error fetching history:', error)
    return NextResponse.json({ error: 'Failed to fetch history' }, { status: 500 })
  }
}
