'use client'

import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-purple-50/30 to-blue-50/20 flex items-center justify-center p-4">
      <div className="max-w-3xl text-center space-y-12">

        {/* Hero Title with Glow */}
        <div className="relative animate-fade-in">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-400/20 to-blue-400/20 rounded-full blur-3xl"></div>
          <h1 className="relative text-8xl font-extralight text-gray-800 tracking-tight">
            Eneuroa
          </h1>
        </div>

        {/* Philosophy with gradient line */}
        <div className="animate-slide-up-delay-100 space-y-6">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-100 to-blue-100 opacity-30 rounded-3xl blur-2xl"></div>
            <div className="relative bg-white/60 backdrop-blur-md p-10 rounded-3xl border border-white/50 shadow-xl">
              <p className="text-3xl text-gray-700 font-extralight leading-relaxed tracking-wide">
                Identity → Emotion → Action → Reflection
              </p>
            </div>
          </div>
          <p className="text-xl text-gray-500 font-light leading-relaxed">
            Daily transformation through serene power
          </p>
        </div>

        {/* CTA Button */}
        <div className="pt-4 animate-slide-up-delay-200 space-y-6">
          <Link
            href="/auth/signup"
            className="group inline-block px-14 py-6 bg-gradient-to-r from-purple-500 to-blue-500 text-white text-xl font-light rounded-2xl hover:shadow-2xl hover:shadow-purple-200/50 transition-all duration-500 hover:scale-[1.05] relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-blue-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <span className="relative">Begin Your Journey</span>
          </Link>
          <p className="text-gray-600 font-light">
            Already have an account?{' '}
            <Link href="/auth/signin" className="text-purple-600 hover:text-purple-700 transition-colors underline">
              Sign in
            </Link>
          </p>
        </div>

        {/* Subtle Tagline */}
        <p className="text-sm text-gray-400 font-light tracking-wider uppercase animate-fade-in-delay-300">
          Intentional Evolution, One Moment at a Time
        </p>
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
          animation: fade-in 0.8s ease-out forwards;
        }

        .animate-fade-in-delay-300 {
          animation: fade-in 0.8s ease-out 0.3s forwards;
          opacity: 0;
        }

        .animate-slide-up-delay-100 {
          animation: slide-up 0.8s ease-out 0.1s forwards;
          opacity: 0;
        }

        .animate-slide-up-delay-200 {
          animation: slide-up 0.8s ease-out 0.2s forwards;
          opacity: 0;
        }
      `}</style>
    </div>
  )
}
