# Eneuroa - Intentional Evolution

Transform your life through identity-first, emotionally-aware daily actions.

## What is Eneuroa?

Eneuroa is an AI-powered personal transformation app that helps you live your identity through one emotionally-aware step at a time. Unlike traditional goal-tracking apps, Eneuroa starts with **who you're becoming**, not what you want to achieve.

### Core Philosophy
- **Identity first, not goals first** - Define who you're becoming, then act from that identity
- **Emotions as information** - Use feelings to calibrate your actions, not as obstacles
- **Evolution, not explosion** - Small, sustainable steps compound into transformation
- **Serene power** - Calm, grounded, compassionate approach to growth

## ✨ Features

### 1. Personalized Onboarding
- Choose identity archetypes (Builder, Healer, Leader, etc.)
- Craft your identity statement ("I am becoming someone who...")
- Select your primary life domain
- Set your baseline satisfaction

### 2. AI-Powered Daily Sessions
- **Emotional check-in** with 8 states + intensity (1-10)
- **Evolution Companion** generates personalized guidance
- Identity-aligned micro-actions calibrated to your emotional capacity
- Completion tracking + optional reflection

### 3. Timeline & History
- Visual timeline of your emotional journey
- Dominant emotion analysis
- Streak tracking
- Identity reminder at the top

### 4. Weekly AI Review
- Cinematic reflection on your week
- Compassionate acknowledgment of patterns
- Strengths recognition
- Gentle growth insights
- Small, doable adjustments

## 🎨 Design

**Serene Power Aesthetic**
- Glassmorphism effects
- Soft gradient backgrounds
- Staggered animations
- Emotion-based color system
- Spacious, breathable typography

## 🚀 Quick Start

See [QUICK_START.md](QUICK_START.md) for detailed setup instructions.

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Add your OPENAI_API_KEY to .env

# Initialize database
npm run db:push

# Start development server
npm run dev
```

Visit http://localhost:3000

## 📚 Documentation

- **[QUICK_START.md](QUICK_START.md)** - Local development setup
- **[SUPABASE_SETUP.md](SUPABASE_SETUP.md)** - Connect to Supabase PostgreSQL database
- **[DEPLOYMENT_READINESS.md](DEPLOYMENT_READINESS.md)** - Production deployment guide
- **[EVOLUTION_COMPANION.md](EVOLUTION_COMPANION.md)** - AI guidance system details
- **[WEEKLY_REVIEW_COACH.md](WEEKLY_REVIEW_COACH.md)** - Weekly reflection system

## 🛠️ Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Database:** Prisma + Supabase PostgreSQL
- **Authentication:** NextAuth.js with JWT sessions
- **Styling:** Tailwind CSS
- **AI:** OpenAI GPT-4o Mini
- **Deployment:** Vercel

## 📊 Project Status

**Current Version:** 0.1.0 (MVP)

### Completed
- ✅ Complete user journey (landing → onboarding → daily → history → review)
- ✅ AI-powered Evolution Companion
- ✅ AI-powered Weekly Review Coach
- ✅ Cinematic UI/UX with glassmorphism
- ✅ Emotion tracking + intensity system
- ✅ Streak counter
- ✅ Timeline visualization
- ✅ **Authentication system (NextAuth.js with email/password)**
- ✅ **Production database (Supabase PostgreSQL)**

### Required for Production
- ⏳ Error tracking (Sentry)
- ⏳ Input validation (Zod)
- ⏳ API rate limiting
- ⏳ Privacy policy + Terms of Service

### Future Enhancements
- 📧 Email notifications
- 📤 Data export
- 🌙 Dark mode
- 📱 Mobile app (React Native)
- 🤝 Social sharing
- 📈 Advanced analytics

## 🎯 Unique Value Proposition

### vs. Calm/Headspace
- **Identity-first vs. activity-first**
- Real-time AI personalization vs. preset content
- Emotional calibration vs. one-size-fits-all

### vs. Day One/Journey
- AI-powered reflection vs. manual journaling
- Forward-looking (becoming) vs. backward-looking (recording)
- Micro-actions vs. passive logging

### vs. Habit Trackers
- Identity-based vs. behavior-based
- Emotional awareness vs. completion tracking
- Evolution vs. streaks

## 💰 Cost Structure (Estimated)

For 1000 active users:
- **AI (OpenAI):** ~$4-5/month
- **Database:** $0-20/month
- **Hosting:** $20/month (Vercel Pro)
- **Total:** $25-45/month

## 🤝 Contributing

This is a closed-source project, but feedback is welcome!

## 📄 License

Proprietary - All rights reserved

## 👤 Author

Built with serene power.

---

**Start your intentional evolution today.**
