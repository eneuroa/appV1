# Eneuroa - Quick Start Guide

## 🚀 Local Development Setup

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd eneuroa-v1
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
```bash
cp .env.example .env
```

Then edit `.env` and add your API keys:
```bash
DATABASE_URL="file:./dev.db"
OPENAI_API_KEY=your-openai-api-key-here
```

Get your OpenAI API key at: https://platform.openai.com/api-keys

4. **Set up the database**
```bash
npm run db:push
```

5. **Start the development server**
```bash
npm run dev
```

6. **Open your browser**
Navigate to: http://localhost:3000

---

## 📱 User Flow

### 1. Landing Page (`/`)
- Introduces Eneuroa's philosophy
- "Begin Your Journey" CTA

### 2. Onboarding (`/onboarding`)
**Step 1:** Choose 1-2 identity archetypes
**Step 2:** Write your identity statement ("I am becoming someone who...")
**Step 3:** Select your primary life domain
**Step 4:** Rate your current satisfaction (1-10)

### 3. Daily Session (`/today`)
**Step 1:** How are you feeling? (8 emotions)
**Step 2:** Emotion intensity + optional context
**Step 3:** AI generates personalized focus + micro-action
**Step 4:** Mark as completed + optional reflection

### 4. History (`/history`)
- Timeline of past sessions
- Dominant emotion for the week
- Current streak counter
- Identity reminder at top
- Access to Weekly Review

### 5. Weekly Review (`/review`)
- AI-generated cinematic reflection
- 5 sections: Narrative, Strengths, Insight, Adjustment, Identity Reminder

---

## 🛠️ Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint

npm run db:generate  # Generate Prisma client
npm run db:push      # Push schema changes to database
npm run db:studio    # Open Prisma Studio (database GUI)
```

---

## 📂 Project Structure

```
eneuroa-v1/
├── app/
│   ├── api/                    # API routes
│   │   ├── onboarding/         # Save user setup
│   │   ├── user-data/          # Fetch user profile
│   │   ├── history/            # Weekly history
│   │   ├── weekly-review/      # AI weekly reflection
│   │   └── daily/
│   │       ├── focus-emotional/ # AI guidance
│   │       └── complete/       # Save session
│   ├── page.tsx                # Landing page
│   ├── onboarding/page.tsx     # 4-step onboarding
│   ├── today/page.tsx          # Daily session
│   ├── history/page.tsx        # Timeline
│   ├── review/page.tsx         # Weekly review
│   └── layout.tsx              # Root layout
├── prisma/
│   └── schema.prisma           # Database schema
├── lib/
│   └── prisma.ts               # Prisma client
├── .env.example                # Environment template
└── package.json
```

---

## 🗄️ Database Schema

### Models
- **User** - Basic user info
- **UserIdentity** - Archetypes + identity statement
- **VisionProfile** - Primary domain + satisfaction
- **DailyEmotionalState** - Emotion + intensity tracking
- **DailyActionSession** - Focus + micro-action + completion

---

## 🤖 AI Features

### Evolution Companion
- **Model:** GPT-4o Mini
- **Purpose:** Generate emotionally-aware daily guidance
- **Input:** Identity, domain, emotion, intensity, context
- **Output:** Focus reflection + micro-action

### Weekly Review Coach
- **Model:** GPT-4o Mini
- **Purpose:** Cinematic weekly reflection
- **Input:** Last 7 days of sessions + user identity
- **Output:** 5-part reflection (narrative, strengths, insight, adjustment, reminder)

---

## 🎨 Design Philosophy

**Serene Power** - Calm, grounded, cinematic, compassionate

### Visual Style
- Glassmorphism (`backdrop-blur-md`, `bg-white/60`)
- Soft gradients (`from-purple-500 to-blue-500`)
- Staggered animations with delays
- Emotion-based color system (8 palettes)
- Spacious typography (`font-extralight`, `font-light`)

### Tone Guidelines
- Never judge, criticize, or hype
- Compassion before challenge
- Identity-first, not goals-first
- Emotions as information, not instructions
- Evolution, not explosion

---

## 🔑 Environment Variables

```bash
DATABASE_URL          # Database connection string
OPENAI_API_KEY        # OpenAI API key (required)
ANTHROPIC_API_KEY     # Anthropic API key (optional backup)
NODE_ENV              # development | production | test
```

---

## 🚨 Troubleshooting

### "Prisma Client not found"
```bash
npm run db:generate
```

### "OpenAI API Error"
- Check your API key in `.env`
- Verify you have credits in your OpenAI account
- Check the console for specific error messages

### Database issues
```bash
rm dev.db dev.db-journal
npm run db:push
```

### Port 3000 already in use
```bash
# Kill the process
npx kill-port 3000

# Or use a different port
PORT=3001 npm run dev
```

---

## 📊 Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Database:** SQLite (dev) → PostgreSQL (production)
- **ORM:** Prisma 5
- **Styling:** Tailwind CSS
- **AI:** OpenAI GPT-4o Mini
- **Deployment:** Vercel (recommended)

---

## 📚 Next Steps

1. Complete onboarding flow
2. Try a daily session
3. Review your history
4. Generate a weekly review

---

## 🆘 Need Help?

- Check `DEPLOYMENT_READINESS.md` for production setup
- Review `EVOLUTION_COMPANION.md` for AI details
- See `WEEKLY_REVIEW_COACH.md` for review system

---

**Built with serene power. 🌊**
