'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

type SessionData = {
  date: string
  emotion: string
  intensity: number
  focus: string
  microAction: string
  completed: boolean
}

type UserData = {
  identityStatement: string
  primaryDomain: string
  archetypes: string[]
  satisfaction: number
}

// Emotion color mappings with serene gradients
const emotionColors: Record<string, { primary: string; secondary: string; glow: string; bg: string }> = {
  'Anxious': { primary: 'from-amber-400', secondary: 'to-orange-500', glow: 'shadow-amber-200/50', bg: 'bg-amber-50/30' },
  'Peaceful': { primary: 'from-blue-400', secondary: 'to-cyan-500', glow: 'shadow-blue-200/50', bg: 'bg-blue-50/30' },
  'Frustrated': { primary: 'from-red-400', secondary: 'to-rose-500', glow: 'shadow-red-200/50', bg: 'bg-red-50/30' },
  'Hopeful': { primary: 'from-green-400', secondary: 'to-emerald-500', glow: 'shadow-green-200/50', bg: 'bg-green-50/30' },
  'Overwhelmed': { primary: 'from-purple-400', secondary: 'to-violet-500', glow: 'shadow-purple-200/50', bg: 'bg-purple-50/30' },
  'Energized': { primary: 'from-yellow-400', secondary: 'to-amber-500', glow: 'shadow-yellow-200/50', bg: 'bg-yellow-50/30' },
  'Sad': { primary: 'from-indigo-400', secondary: 'to-blue-600', glow: 'shadow-indigo-200/50', bg: 'bg-indigo-50/30' },
  'Content': { primary: 'from-purple-400', secondary: 'to-pink-500', glow: 'shadow-purple-200/50', bg: 'bg-purple-50/30' },
}

// Emotional reflections based on dominant emotion
const emotionReflections: Record<string, string> = {
  'Anxious': 'This week, your journey moved through moments of careful awareness.',
  'Peaceful': 'This week, your emotional center revolved around calm presence.',
  'Frustrated': 'This week, you channeled friction into forward momentum.',
  'Hopeful': 'This week, your vision pulled you gently toward becoming.',
  'Overwhelmed': 'This week, you practiced choosing one thing at a time.',
  'Energized': 'This week, your energy carried you through intentional action.',
  'Sad': 'This week, you moved gently through difficult terrain.',
  'Content': 'This week, you found stable ground for sustainable growth.',
}

export default function HistoryPage() {
  const [sessions, setSessions] = useState<SessionData[]>([])
  const [dominantEmotion, setDominantEmotion] = useState('')
  const [streak, setStreak] = useState(0)
  const [userData, setUserData] = useState<UserData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Fetch both history and user data in parallel
    Promise.all([
      fetch('/api/history').then(res => res.json()),
      fetch('/api/user-data').then(res => res.json())
    ])
      .then(([historyData, userData]) => {
        setSessions(historyData.sessions)
        setDominantEmotion(historyData.dominantEmotion)
        setStreak(historyData.streak)
        setUserData(userData)
        setLoading(false)
      })
      .catch(err => {
        console.error('Error loading data:', err)
        setLoading(false)
      })
  }, [])

  const getEmotionStyle = (emotion: string) => {
    return emotionColors[emotion] || emotionColors['Content']
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'short',
      day: 'numeric'
    }).replace(',', ' •')
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-50 via-purple-50/30 to-blue-50/20 flex items-center justify-center">
        <div className="space-y-4 text-center animate-pulse">
          <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-purple-200 to-blue-200 blur-sm"></div>
          <div className="text-lg text-gray-500 font-light">Loading your journey...</div>
        </div>
      </div>
    )
  }

  const dominantStyle = getEmotionStyle(dominantEmotion)

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-purple-50/30 to-blue-50/20">
      <div className="max-w-4xl mx-auto px-4 py-12 space-y-12">

        {/* Header */}
        <div className="flex justify-between items-center animate-fade-in">
          <div className="space-y-1">
            <h1 className="text-5xl font-extralight text-gray-800 tracking-tight">Your Journey</h1>
            <p className="text-gray-500 font-light">A timeline of intentional evolution</p>
          </div>
          <div className="flex gap-3">
            <Link
              href="/review"
              className="group px-6 py-3 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-2xl hover:shadow-2xl hover:shadow-purple-200/50 transition-all duration-300 hover:scale-[1.02]"
            >
              <span className="font-light">Weekly Review</span>
            </Link>
            <Link
              href="/today"
              className="group px-6 py-3 bg-white/80 backdrop-blur-sm text-gray-700 rounded-2xl border border-gray-200/50 hover:border-purple-300/50 hover:shadow-lg hover:shadow-purple-100/50 transition-all duration-300 hover:scale-[1.02]"
            >
              <span className="group-hover:text-purple-600 transition-colors">Today&apos;s Session</span>
            </Link>
          </div>
        </div>

        {/* Identity-First Reminder */}
        {userData && (
          <div className="relative animate-slide-up" style={{ animationDelay: '50ms' }}>
            <div className="absolute inset-0 bg-gradient-to-br from-purple-100 to-blue-100 opacity-20 rounded-3xl blur-2xl"></div>
            <div className="relative bg-white/60 backdrop-blur-md p-10 rounded-3xl border border-white/50 shadow-lg space-y-5">
              <p className="text-xs uppercase tracking-[0.2em] text-gray-500 font-light text-center">
                Your Identity
              </p>

              <div className="text-center space-y-4">
                <p className="text-3xl font-light text-gray-800 leading-relaxed">
                  You are becoming someone who{' '}
                  <span className="bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent font-normal">
                    {userData.identityStatement.toLowerCase()}
                  </span>
                </p>
              </div>

              {/* Optional: Archetype chips */}
              {userData.archetypes && userData.archetypes.length > 0 && (
                <div className="flex justify-center gap-3 pt-2">
                  {userData.archetypes.map((archetype, index) => (
                    <div
                      key={index}
                      className="px-4 py-2 bg-gradient-to-r from-purple-50 to-blue-50 text-gray-600 rounded-full text-sm font-light border border-purple-100/50"
                    >
                      {archetype}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {sessions.length === 0 ? (
          /* Cinematic Empty State */
          <div className="flex flex-col items-center justify-center py-24 space-y-8 animate-fade-in">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-400/20 to-blue-400/20 rounded-full blur-3xl"></div>
              <div className="relative w-32 h-32 rounded-full bg-gradient-to-br from-purple-100 to-blue-100 flex items-center justify-center backdrop-blur-sm border border-white/50">
                <svg className="w-16 h-16 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
              </div>
            </div>
            <div className="text-center space-y-3 max-w-md">
              <h2 className="text-2xl font-light text-gray-700">Your evolution story begins today</h2>
              <p className="text-gray-500 leading-relaxed">
                Each session you complete becomes a moment in your journey. A record of who you&apos;re becoming.
              </p>
            </div>
            <Link
              href="/today"
              className="group px-8 py-4 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-2xl text-lg font-light hover:shadow-2xl hover:shadow-purple-200/50 transition-all duration-500 hover:scale-[1.05]"
            >
              Begin Your First Session
            </Link>
          </div>
        ) : (
          <>
            {/* Dominant Emotion - Cinematic Center Piece */}
            <div className="relative animate-slide-up" style={{ animationDelay: '100ms' }}>
              <div className={`absolute inset-0 bg-gradient-to-br ${dominantStyle.primary} ${dominantStyle.secondary} opacity-5 rounded-3xl blur-2xl`}></div>
              <div className={`relative bg-white/60 backdrop-blur-md p-10 rounded-3xl border border-white/50 ${dominantStyle.glow} shadow-xl text-center space-y-4`}>
                <p className="text-sm uppercase tracking-[0.2em] text-gray-500 font-light">This Week&apos;s Emotional Center</p>

                {/* Emotion with glowing ring */}
                <div className="relative inline-block">
                  <div className={`absolute -inset-4 bg-gradient-to-br ${dominantStyle.primary} ${dominantStyle.secondary} opacity-20 rounded-full blur-xl animate-pulse`}></div>
                  <div className={`relative text-5xl font-extralight bg-gradient-to-br ${dominantStyle.primary} ${dominantStyle.secondary} bg-clip-text text-transparent`}>
                    {dominantEmotion}
                  </div>
                </div>

                {/* Reflection */}
                <p className="text-gray-600 leading-relaxed max-w-2xl mx-auto italic font-light">
                  {emotionReflections[dominantEmotion] || 'This week, you continued your journey of intentional growth.'}
                </p>
              </div>
            </div>

            {/* Streak - Cinematic */}
            <div className="relative animate-slide-up" style={{ animationDelay: '200ms' }}>
              <div className="absolute inset-0 bg-gradient-to-br from-purple-400/10 to-blue-400/10 rounded-3xl blur-2xl"></div>
              <div className="relative bg-white/60 backdrop-blur-md p-10 rounded-3xl border border-white/50 shadow-lg text-center space-y-3">
                <div className="relative inline-block">
                  <div className="absolute -inset-6 bg-gradient-to-br from-purple-400/20 to-blue-400/20 rounded-full blur-2xl"></div>
                  <div className="relative text-7xl font-extralight bg-gradient-to-br from-purple-500 to-blue-500 bg-clip-text text-transparent">
                    {streak}
                  </div>
                </div>
                <p className="text-gray-600 font-light tracking-wide">
                  {streak === 1 ? 'Day' : 'Days'} of Intentional Evolution
                </p>
              </div>
            </div>

            {/* Timeline */}
            <div className="space-y-6 animate-slide-up" style={{ animationDelay: '300ms' }}>
              <h2 className="text-2xl font-light text-gray-700 flex items-center gap-3">
                <div className="w-1 h-8 bg-gradient-to-b from-purple-400 to-blue-400 rounded-full"></div>
                Recent Sessions
              </h2>

              <div className="relative space-y-4">
                {/* Vertical timeline line */}
                <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-purple-200 via-blue-200 to-transparent"></div>

                {sessions.map((session, index) => {
                  const style = getEmotionStyle(session.emotion)
                  return (
                    <div
                      key={index}
                      className="relative group animate-fade-in-up"
                      style={{ animationDelay: `${400 + index * 50}ms` }}
                    >
                      {/* Timeline indicator */}
                      <div className={`absolute left-6 top-8 w-3 h-3 rounded-full bg-gradient-to-br ${style.primary} ${style.secondary} ${style.glow} shadow-lg transform -translate-x-1/2 group-hover:scale-150 transition-transform duration-300`}></div>

                      {/* Session card */}
                      <div className="ml-14 group-hover:translate-x-1 transition-all duration-300">
                        <div className={`bg-white/70 backdrop-blur-sm p-6 rounded-2xl border border-gray-200/50 hover:border-gray-300/50 shadow-sm hover:shadow-xl transition-all duration-300 space-y-4 ${style.bg}`}>
                          <div className="flex justify-between items-start">
                            <div className="space-y-1">
                              <p className="text-sm text-gray-500 font-light">
                                {formatDate(session.date)}
                              </p>
                              <div className="flex items-center gap-3">
                                <p className={`text-xl font-light bg-gradient-to-r ${style.primary} ${style.secondary} bg-clip-text text-transparent`}>
                                  {session.emotion}
                                </p>
                                <span className="text-sm text-gray-400 font-light">
                                  {session.intensity}/10
                                </span>
                              </div>
                            </div>
                            {session.completed && (
                              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center shadow-lg shadow-green-200/50">
                                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                                </svg>
                              </div>
                            )}
                          </div>

                          <div className="space-y-3 pl-2 border-l-2 border-gray-100">
                            <div className="pl-3 space-y-1">
                              <p className="text-xs uppercase tracking-wider text-gray-400 font-light">Focus</p>
                              <p className="text-gray-700 leading-relaxed font-light">
                                {session.focus}
                              </p>
                            </div>
                            <div className="pl-3 space-y-1">
                              <p className="text-xs uppercase tracking-wider text-gray-400 font-light">Action</p>
                              <p className="text-gray-600 leading-relaxed font-light">
                                {session.microAction}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </>
        )}
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.6s ease-out forwards;
        }

        .animate-slide-up {
          animation: slide-up 0.8s ease-out forwards;
          opacity: 0;
        }

        .animate-fade-in-up {
          animation: fade-in-up 0.5s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </div>
  )
}
