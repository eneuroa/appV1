'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

const ARCHETYPES = [
  'The Builder',
  'The Nurturer',
  'The Leader',
  'The Visionary',
  'The Healer',
  'The Creator',
  'The Explorer',
  'The Guardian'
]

const DOMAINS = [
  'Health',
  'Money',
  'Relationships',
  'Purpose/Career',
  'Emotional Well-being'
]

export default function OnboardingPage() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [selectedArchetypes, setSelectedArchetypes] = useState<string[]>([])
  const [identityStatement, setIdentityStatement] = useState('')
  const [primaryDomain, setPrimaryDomain] = useState('')
  const [satisfaction, setSatisfaction] = useState(5)

  const toggleArchetype = (archetype: string) => {
    if (selectedArchetypes.includes(archetype)) {
      setSelectedArchetypes(selectedArchetypes.filter(a => a !== archetype))
    } else if (selectedArchetypes.length < 2) {
      setSelectedArchetypes([...selectedArchetypes, archetype])
    }
  }

  const handleComplete = async () => {
    await fetch('/api/onboarding', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        archetypes: selectedArchetypes,
        identityStatement,
        primaryDomain,
        satisfaction
      })
    })

    router.push('/today')
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-purple-50/30 to-blue-50/20 flex items-center justify-center p-4">
      <div className="max-w-3xl w-full py-12">

        {/* Step 1: Archetypes */}
        {step === 1 && (
          <div className="space-y-10 animate-fade-in">
            <div className="text-center space-y-3">
              <p className="text-sm uppercase tracking-[0.2em] text-gray-500 font-light">Step 1 of 4</p>
              <h1 className="text-5xl font-extralight text-gray-800 tracking-tight">
                Choose 1–2 Identity Archetypes
              </h1>
              <p className="text-lg text-gray-500 font-light">Select the ones that resonate with who you&apos;re becoming</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {ARCHETYPES.map((archetype, index) => (
                <button
                  key={archetype}
                  onClick={() => toggleArchetype(archetype)}
                  className={`group p-8 rounded-2xl text-lg font-light transition-all duration-300 animate-fade-in-up ${
                    selectedArchetypes.includes(archetype)
                      ? 'bg-gradient-to-br from-purple-500 to-blue-500 text-white shadow-xl shadow-purple-200/50 scale-[1.02]'
                      : 'bg-white/70 backdrop-blur-sm text-gray-700 hover:bg-white hover:shadow-lg border border-gray-200/50 hover:border-purple-300/50'
                  }`}
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  {archetype}
                </button>
              ))}
            </div>

            <button
              onClick={() => setStep(2)}
              disabled={selectedArchetypes.length === 0}
              className="w-full py-5 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-2xl text-lg font-light disabled:opacity-40 disabled:cursor-not-allowed hover:shadow-2xl hover:shadow-purple-200/50 transition-all duration-500 hover:scale-[1.02] disabled:hover:scale-100"
            >
              Continue
            </button>
          </div>
        )}

        {/* Step 2: Identity Statement */}
        {step === 2 && (
          <div className="space-y-10 animate-fade-in">
            <div className="text-center space-y-3">
              <p className="text-sm uppercase tracking-[0.2em] text-gray-500 font-light">Step 2 of 4</p>
              <h1 className="text-5xl font-extralight text-gray-800 tracking-tight leading-tight">
                I am becoming someone who...
              </h1>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-100 to-blue-100 opacity-20 rounded-3xl blur-2xl"></div>
              <textarea
                value={identityStatement}
                onChange={(e) => setIdentityStatement(e.target.value)}
                placeholder="...leads with calm strength and builds meaningful connections"
                className="relative w-full p-8 text-xl font-light bg-white/70 backdrop-blur-sm border-2 border-gray-200/50 rounded-3xl focus:border-purple-400 focus:outline-none min-h-[240px] placeholder:text-gray-400 transition-all duration-300 focus:shadow-xl focus:shadow-purple-100/50"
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
                onClick={() => setStep(3)}
                disabled={!identityStatement.trim()}
                className="flex-1 py-5 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-2xl text-lg font-light disabled:opacity-40 disabled:cursor-not-allowed hover:shadow-2xl hover:shadow-purple-200/50 transition-all duration-500 hover:scale-[1.02] disabled:hover:scale-100"
              >
                Continue
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Primary Domain */}
        {step === 3 && (
          <div className="space-y-10 animate-fade-in">
            <div className="text-center space-y-3">
              <p className="text-sm uppercase tracking-[0.2em] text-gray-500 font-light">Step 3 of 4</p>
              <h1 className="text-5xl font-extralight text-gray-800 tracking-tight">
                Choose Your Primary Domain
              </h1>
              <p className="text-lg text-gray-500 font-light">Where do you want to focus your growth?</p>
            </div>

            <div className="space-y-3">
              {DOMAINS.map((domain, index) => (
                <button
                  key={domain}
                  onClick={() => setPrimaryDomain(domain)}
                  className={`group w-full p-7 rounded-2xl text-xl font-light transition-all duration-300 text-left animate-fade-in-up ${
                    primaryDomain === domain
                      ? 'bg-gradient-to-br from-purple-500 to-blue-500 text-white shadow-xl shadow-purple-200/50'
                      : 'bg-white/70 backdrop-blur-sm text-gray-700 hover:bg-white hover:shadow-lg border border-gray-200/50 hover:border-purple-300/50 hover:translate-x-1'
                  }`}
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  {domain}
                </button>
              ))}
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => setStep(2)}
                className="px-8 py-5 bg-white/70 backdrop-blur-sm text-gray-700 rounded-2xl text-lg font-light border border-gray-200/50 hover:border-purple-300/50 hover:shadow-lg transition-all duration-300 hover:scale-[1.02]"
              >
                Back
              </button>
              <button
                onClick={() => setStep(4)}
                disabled={!primaryDomain}
                className="flex-1 py-5 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-2xl text-lg font-light disabled:opacity-40 disabled:cursor-not-allowed hover:shadow-2xl hover:shadow-purple-200/50 transition-all duration-500 hover:scale-[1.02] disabled:hover:scale-100"
              >
                Continue
              </button>
            </div>
          </div>
        )}

        {/* Step 4: Satisfaction */}
        {step === 4 && (
          <div className="space-y-10 animate-fade-in">
            <div className="text-center space-y-3">
              <p className="text-sm uppercase tracking-[0.2em] text-gray-500 font-light">Step 4 of 4</p>
              <h1 className="text-5xl font-extralight text-gray-800 tracking-tight">
                Current Satisfaction
              </h1>
              <p className="text-lg text-gray-500 font-light">How satisfied are you in this area today?</p>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-100 to-blue-100 opacity-20 rounded-3xl blur-2xl"></div>
              <div className="relative bg-white/70 backdrop-blur-sm p-10 rounded-3xl border border-white/50 shadow-lg space-y-8">
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={satisfaction}
                  onChange={(e) => setSatisfaction(Number(e.target.value))}
                  className="w-full h-2 bg-gradient-to-r from-purple-200 to-blue-200 rounded-full appearance-none cursor-pointer accent-purple-500"
                />

                <div className="relative inline-block w-full text-center">
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-400/20 to-blue-400/20 rounded-full blur-2xl"></div>
                  <div className="relative text-8xl font-extralight bg-gradient-to-br from-purple-500 to-blue-500 bg-clip-text text-transparent">
                    {satisfaction}
                  </div>
                </div>

                <div className="flex justify-between text-sm text-gray-500 font-light">
                  <span>Not satisfied</span>
                  <span>Very satisfied</span>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => setStep(3)}
                className="px-8 py-5 bg-white/70 backdrop-blur-sm text-gray-700 rounded-2xl text-lg font-light border border-gray-200/50 hover:border-purple-300/50 hover:shadow-lg transition-all duration-300 hover:scale-[1.02]"
              >
                Back
              </button>
              <button
                onClick={handleComplete}
                className="flex-1 py-5 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-2xl text-lg font-light hover:shadow-2xl hover:shadow-purple-200/50 transition-all duration-500 hover:scale-[1.02]"
              >
                Begin Your Journey
              </button>
            </div>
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

        .animate-fade-in-up {
          animation: fade-in-up 0.5s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </div>
  )
}
