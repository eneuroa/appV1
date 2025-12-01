'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

type WeeklyReview = {
  narrative: string
  strengths: string
  insight: string
  adjustment: string
  identityReminder: string
}

export default function WeeklyReviewPage() {
  const [review, setReview] = useState<WeeklyReview | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Fetch user data first, then generate review
    fetch('/api/user-data')
      .then((res) => res.json())
      .then((userData) => {
        return fetch('/api/weekly-review', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            identityStatement: userData.identityStatement,
            primaryDomain: userData.primaryDomain,
          }),
        })
      })
      .then((res) => res.json())
      .then((data) => {
        setReview(data)
        setLoading(false)
      })
      .catch((err) => {
        console.error('Error loading review:', err)
        setLoading(false)
      })
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-50 via-purple-50/30 to-blue-50/20 flex items-center justify-center">
        <div className="space-y-4 text-center animate-pulse">
          <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-purple-200 to-blue-200 blur-sm"></div>
          <div className="text-lg text-gray-500 font-light">Reflecting on your week...</div>
        </div>
      </div>
    )
  }

  if (!review) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-50 via-purple-50/30 to-blue-50/20 flex items-center justify-center">
        <div className="text-center space-y-4">
          <p className="text-lg text-gray-600">Unable to load your weekly review.</p>
          <Link
            href="/history"
            className="inline-block px-6 py-3 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-2xl hover:shadow-xl transition-all"
          >
            Back to History
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-purple-50/30 to-blue-50/20">
      <div className="max-w-3xl mx-auto px-4 py-12 space-y-12">
        {/* Header */}
        <div className="flex justify-between items-center animate-fade-in">
          <div className="space-y-1">
            <h1 className="text-5xl font-extralight text-gray-800 tracking-tight">Weekly Review</h1>
            <p className="text-gray-500 font-light">A reflection on your journey</p>
          </div>
          <Link
            href="/history"
            className="group px-6 py-3 bg-white/80 backdrop-blur-sm text-gray-700 rounded-2xl border border-gray-200/50 hover:border-purple-300/50 hover:shadow-lg hover:shadow-purple-100/50 transition-all duration-300 hover:scale-[1.02]"
          >
            <span className="group-hover:text-purple-600 transition-colors font-light">View History</span>
          </Link>
        </div>

        {/* Narrative */}
        <div className="relative animate-slide-up" style={{ animationDelay: '50ms' }}>
          <div className="absolute inset-0 bg-gradient-to-br from-purple-100 to-blue-100 opacity-20 rounded-3xl blur-2xl"></div>
          <div className="relative bg-white/60 backdrop-blur-md p-10 rounded-3xl border border-white/50 shadow-lg space-y-4">
            <p className="text-xs uppercase tracking-[0.2em] text-gray-500 font-light">The Story of Your Week</p>
            <p className="text-xl text-gray-700 leading-relaxed font-light">{review.narrative}</p>
          </div>
        </div>

        {/* Strengths */}
        <div className="relative animate-slide-up" style={{ animationDelay: '100ms' }}>
          <div className="absolute inset-0 bg-gradient-to-br from-green-100 to-emerald-100 opacity-20 rounded-3xl blur-2xl"></div>
          <div className="relative bg-white/60 backdrop-blur-md p-10 rounded-3xl border border-white/50 shadow-lg space-y-4">
            <p className="text-xs uppercase tracking-[0.2em] text-gray-500 font-light">What You Brought</p>
            <p className="text-xl text-gray-700 leading-relaxed font-light">{review.strengths}</p>
          </div>
        </div>

        {/* Insight */}
        <div className="relative animate-slide-up" style={{ animationDelay: '150ms' }}>
          <div className="absolute inset-0 bg-gradient-to-br from-amber-100 to-yellow-100 opacity-20 rounded-3xl blur-2xl"></div>
          <div className="relative bg-white/60 backdrop-blur-md p-10 rounded-3xl border border-white/50 shadow-lg space-y-4">
            <p className="text-xs uppercase tracking-[0.2em] text-gray-500 font-light">One Gentle Insight</p>
            <p className="text-xl text-gray-700 leading-relaxed font-light italic">{review.insight}</p>
          </div>
        </div>

        {/* Adjustment */}
        <div className="relative animate-slide-up" style={{ animationDelay: '200ms' }}>
          <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-cyan-100 opacity-20 rounded-3xl blur-2xl"></div>
          <div className="relative bg-white/60 backdrop-blur-md p-10 rounded-3xl border border-white/50 shadow-lg space-y-4">
            <p className="text-xs uppercase tracking-[0.2em] text-gray-500 font-light">For the Week Ahead</p>
            <p className="text-xl text-gray-700 leading-relaxed font-light">{review.adjustment}</p>
          </div>
        </div>

        {/* Identity Reminder */}
        <div className="relative animate-slide-up" style={{ animationDelay: '250ms' }}>
          <div className="absolute inset-0 bg-gradient-to-br from-purple-100 to-pink-100 opacity-20 rounded-3xl blur-2xl"></div>
          <div className="relative bg-white/60 backdrop-blur-md p-12 rounded-3xl border border-white/50 shadow-xl text-center space-y-4">
            <p className="text-xs uppercase tracking-[0.2em] text-gray-500 font-light">Remember</p>
            <p className="text-2xl font-light text-gray-800 leading-relaxed">
              {review.identityReminder}
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-4 justify-center animate-fade-in" style={{ animationDelay: '300ms' }}>
          <Link
            href="/today"
            className="px-8 py-4 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-2xl text-lg font-light hover:shadow-2xl hover:shadow-purple-200/50 transition-all duration-500 hover:scale-[1.05]"
          >
            Continue Your Journey
          </Link>
        </div>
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

        .animate-fade-in {
          animation: fade-in 0.6s ease-out forwards;
        }

        .animate-slide-up {
          animation: slide-up 0.8s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </div>
  )
}
