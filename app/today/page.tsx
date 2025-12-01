'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

const EMOTIONS = [
  'Anxious',
  'Peaceful',
  'Frustrated',
  'Hopeful',
  'Overwhelmed',
  'Energized',
  'Sad',
  'Content'
]

// Emotion color mappings matching history page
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

type UserData = {
  identityStatement: string
  primaryDomain: string
}

export default function TodayPage() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [userData, setUserData] = useState<UserData | null>(null)
  const [selectedEmotion, setSelectedEmotion] = useState('')
  const [intensity, setIntensity] = useState(5)
  const [context, setContext] = useState('')
  const [focus, setFocus] = useState('')
  const [microAction, setMicroAction] = useState('')
  const [completed, setCompleted] = useState(false)
  const [reflection, setReflection] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetch('/api/user-data')
      .then(res => res.json())
      .then(data => setUserData(data))
  }, [])

  const handleGenerateAction = async () => {
    setLoading(true)
    const response = await fetch('/api/daily/focus-emotional', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        identityStatement: userData?.identityStatement,
        primaryDomain: userData?.primaryDomain,
        emotion: selectedEmotion,
        intensity,
        context
      })
    })
    const data = await response.json()
    setFocus(data.focus)
    setMicroAction(data.microAction)
    setLoading(false)
    setStep(3)
  }

  const handleComplete = async () => {
    await fetch('/api/daily/complete', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        emotion: selectedEmotion,
        intensity,
        context,
        focus,
        microAction,
        completed,
        reflection
      })
    })
    router.push('/history')
  }

  const getEmotionStyle = (emotion: string) => {
    return emotionColors[emotion] || emotionColors['Content']
  }

  if (!userData) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-50 via-purple-50/30 to-blue-50/20 flex items-center justify-center">
        <div className="space-y-4 text-center animate-pulse">
          <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-purple-200 to-blue-200 blur-sm"></div>
          <div className="text-lg text-gray-500 font-light">Loading your journey...</div>
        </div>
      </div>
    )
  }

  const emotionStyle = selectedEmotion ? getEmotionStyle(selectedEmotion) : null

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-purple-50/30 to-blue-50/20 flex items-center justify-center p-4">
      <div className="max-w-3xl w-full py-12 space-y-8">

        {/* Header with History Link */}
        <div className="flex justify-between items-center animate-fade-in">
          <h1 className="text-4xl font-extralight text-gray-800 tracking-tight">Today&apos;s Session</h1>
          <Link
            href="/history"
            className="group px-6 py-3 bg-white/80 backdrop-blur-sm text-gray-700 rounded-2xl border border-gray-200/50 hover:border-purple-300/50 hover:shadow-lg hover:shadow-purple-100/50 transition-all duration-300 hover:scale-[1.02]"
          >
            <span className="group-hover:text-purple-600 transition-colors font-light">View History</span>
          </Link>
        </div>

        {/* Step 1: Emotion Selection */}
        {step === 1 && (
          <div className="space-y-10 animate-slide-up" style={{ animationDelay: '100ms' }}>
            {/* Identity Statement */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-100 to-blue-100 opacity-20 rounded-3xl blur-2xl"></div>
              <div className="relative bg-white/60 backdrop-blur-md p-8 rounded-3xl border border-white/50 shadow-lg text-center space-y-2">
                <p className="text-xs uppercase tracking-[0.2em] text-gray-500 font-light">Your Identity</p>
                <h2 className="text-2xl font-light text-gray-800 leading-relaxed">
                  {userData.identityStatement}
                </h2>
              </div>
            </div>

            <div className="h-px bg-gradient-to-r from-transparent via-purple-200 to-transparent"></div>

            {/* Emotion Grid */}
            <div className="space-y-6">
              <h2 className="text-3xl font-extralight text-gray-700 text-center">How are you feeling right now?</h2>
              <div className="grid grid-cols-2 gap-4">
                {EMOTIONS.map((emotion, index) => {
                  const style = getEmotionStyle(emotion)
                  return (
                    <button
                      key={emotion}
                      onClick={() => setSelectedEmotion(emotion)}
                      className={`group p-7 rounded-2xl text-lg font-light transition-all duration-300 animate-fade-in-up ${
                        selectedEmotion === emotion
                          ? `bg-gradient-to-br ${style.primary} ${style.secondary} text-white shadow-xl ${style.glow} scale-[1.02]`
                          : 'bg-white/70 backdrop-blur-sm text-gray-700 hover:bg-white hover:shadow-lg border border-gray-200/50 hover:border-gray-300/50'
                      }`}
                      style={{ animationDelay: `${index * 40}ms` }}
                    >
                      {emotion}
                    </button>
                  )
                })}
              </div>
              <button
                onClick={() => setStep(2)}
                disabled={!selectedEmotion}
                className="w-full py-5 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-2xl text-lg font-light disabled:opacity-40 disabled:cursor-not-allowed hover:shadow-2xl hover:shadow-purple-200/50 transition-all duration-500 hover:scale-[1.02] disabled:hover:scale-100"
              >
                Continue
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Intensity & Context */}
        {step === 2 && emotionStyle && (
          <div className="space-y-10 animate-fade-in">
            <h2 className="text-3xl font-extralight text-gray-700 text-center">
              How intense is this <span className={`bg-gradient-to-r ${emotionStyle.primary} ${emotionStyle.secondary} bg-clip-text text-transparent`}>{selectedEmotion.toLowerCase()}</span> feeling?
            </h2>

            <div className="relative">
              <div className={`absolute inset-0 bg-gradient-to-br ${emotionStyle.primary} ${emotionStyle.secondary} opacity-5 rounded-3xl blur-2xl`}></div>
              <div className={`relative bg-white/70 backdrop-blur-sm p-10 rounded-3xl border border-white/50 shadow-lg space-y-8 ${emotionStyle.bg}`}>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={intensity}
                  onChange={(e) => setIntensity(Number(e.target.value))}
                  className={`w-full h-2 rounded-full appearance-none cursor-pointer accent-purple-500`}
                  style={{
                    background: `linear-gradient(to right, rgb(168 85 247) 0%, rgb(59 130 246) 100%)`
                  }}
                />

                <div className="relative inline-block w-full text-center">
                  <div className={`absolute inset-0 bg-gradient-to-br ${emotionStyle.primary} ${emotionStyle.secondary} opacity-20 rounded-full blur-2xl`}></div>
                  <div className={`relative text-8xl font-extralight bg-gradient-to-br ${emotionStyle.primary} ${emotionStyle.secondary} bg-clip-text text-transparent`}>
                    {intensity}
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-sm text-gray-600 font-light">What&apos;s happening? (optional)</label>
              <input
                type="text"
                value={context}
                onChange={(e) => setContext(e.target.value)}
                placeholder="In one line..."
                className="w-full p-5 bg-white/70 backdrop-blur-sm border-2 border-gray-200/50 rounded-2xl focus:border-purple-400 focus:outline-none font-light placeholder:text-gray-400 transition-all duration-300 focus:shadow-lg"
              />
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => setStep(1)}
                className="px-8 py-5 bg-white/70 backdrop-blur-sm text-gray-700 rounded-2xl text-lg font-light border border-gray-200/50 hover:border-purple-300/50 hover:shadow-lg transition-all duration-300 hover:scale-[1.02]"
              >
                Back
              </button>
              <button
                onClick={handleGenerateAction}
                disabled={loading}
                className="flex-1 py-5 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-2xl text-lg font-light hover:shadow-2xl hover:shadow-purple-200/50 transition-all duration-500 hover:scale-[1.02] disabled:opacity-70"
              >
                {loading ? 'Generating your action...' : 'Get My Action'}
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Focus & Action */}
        {step === 3 && emotionStyle && (
          <div className="space-y-10 animate-fade-in">
            <div className="relative">
              <div className={`absolute inset-0 bg-gradient-to-br ${emotionStyle.primary} ${emotionStyle.secondary} opacity-5 rounded-3xl blur-2xl`}></div>
              <div className={`relative bg-white/70 backdrop-blur-md p-10 rounded-3xl border border-white/50 shadow-xl space-y-8 ${emotionStyle.bg}`}>
                <div className="space-y-3">
                  <p className="text-xs uppercase tracking-[0.2em] text-gray-500 font-light">Today&apos;s Focus</p>
                  <p className="text-3xl font-extralight text-gray-800 leading-relaxed">
                    {focus}
                  </p>
                </div>
                <div className="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>
                <div className="space-y-3">
                  <p className="text-xs uppercase tracking-[0.2em] text-gray-500 font-light">Your Micro-Action</p>
                  <p className="text-xl text-gray-700 leading-relaxed font-light">
                    {microAction}
                  </p>
                </div>
              </div>
            </div>
            <button
              onClick={() => setStep(4)}
              className="w-full py-5 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-2xl text-lg font-light hover:shadow-2xl hover:shadow-purple-200/50 transition-all duration-500 hover:scale-[1.02]"
            >
              I&apos;m Ready
            </button>
          </div>
        )}

        {/* Step 4: Completion & Reflection */}
        {step === 4 && (
          <div className="space-y-10 animate-fade-in">
            <h2 className="text-3xl font-extralight text-gray-700 text-center">Did you complete it?</h2>

            <div className="flex gap-4">
              <button
                onClick={() => setCompleted(true)}
                className={`group flex-1 py-8 rounded-2xl text-xl font-light transition-all duration-300 ${
                  completed
                    ? 'bg-gradient-to-br from-green-500 to-emerald-500 text-white shadow-xl shadow-green-200/50 scale-[1.02]'
                    : 'bg-white/70 backdrop-blur-sm text-gray-700 hover:bg-white hover:shadow-lg border border-gray-200/50 hover:border-green-300/50'
                }`}
              >
                Yes
              </button>
              <button
                onClick={() => setCompleted(false)}
                className={`group flex-1 py-8 rounded-2xl text-xl font-light transition-all duration-300 ${
                  !completed && completed !== null
                    ? 'bg-gradient-to-br from-gray-500 to-slate-500 text-white shadow-xl shadow-gray-200/50 scale-[1.02]'
                    : 'bg-white/70 backdrop-blur-sm text-gray-700 hover:bg-white hover:shadow-lg border border-gray-200/50 hover:border-gray-300/50'
                }`}
              >
                Not yet
              </button>
            </div>

            <div className="space-y-3">
              <label className="text-sm text-gray-600 font-light">How did it feel? (optional)</label>
              <input
                type="text"
                value={reflection}
                onChange={(e) => setReflection(e.target.value)}
                placeholder="One line reflection..."
                className="w-full p-5 bg-white/70 backdrop-blur-sm border-2 border-gray-200/50 rounded-2xl focus:border-purple-400 focus:outline-none font-light placeholder:text-gray-400 transition-all duration-300 focus:shadow-lg"
              />
            </div>

            <button
              onClick={handleComplete}
              className="w-full py-5 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-2xl text-lg font-light hover:shadow-2xl hover:shadow-purple-200/50 transition-all duration-500 hover:scale-[1.02]"
            >
              Save & View History
            </button>
          </div>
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
