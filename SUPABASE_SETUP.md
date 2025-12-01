# Supabase Setup Guide

This guide will help you migrate from SQLite to Supabase PostgreSQL for production deployment.

## Step 1: Create a Supabase Project

1. Go to [https://supabase.com](https://supabase.com) and sign up/sign in
2. Click "New Project"
3. Fill in the details:
   - **Project Name**: `eneuroa` (or your preferred name)
   - **Database Password**: Generate a strong password and **save it securely**
   - **Region**: Choose closest to your users (e.g., US East for North America)
   - **Pricing Plan**: Start with Free tier (includes 500MB database, 2GB bandwidth)
4. Click "Create new project" (takes ~2 minutes to provision)

## Step 2: Get Your Database Connection Strings

Once your project is ready:

1. Go to **Project Settings** (gear icon in sidebar)
2. Click **Database** tab
3. Scroll down to **Connection string** section
4. You'll need TWO connection strings:

### Transaction Pooler (for app runtime):
```
postgresql://postgres.[YOUR-PROJECT-REF]:[YOUR-PASSWORD]@aws-0-us-east-1.pooler.supabase.com:6543/postgres
```

### Direct Connection (for migrations):
```
postgresql://postgres.[YOUR-PROJECT-REF]:[YOUR-PASSWORD]@aws-0-us-east-1.compute.amazonaws.com:5432/postgres
```

**Note:** Replace `[YOUR-PASSWORD]` with your actual database password.

## Step 3: Update Your .env File

Update your `.env` file with the Supabase connection strings:

```bash
# Database - Supabase PostgreSQL
DATABASE_URL="postgresql://postgres.[YOUR-PROJECT-REF]:[YOUR-PASSWORD]@aws-0-us-east-1.pooler.supabase.com:6543/postgres?pgbouncer=true"
DIRECT_URL="postgresql://postgres.[YOUR-PROJECT-REF]:[YOUR-PASSWORD]@aws-0-us-east-1.compute.amazonaws.com:5432/postgres"

# Keep these the same
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=+FeelwzzSsDq98GKIfIUHdbOh7XjK/tRm9F95q+fR5Y=
OPENAI_API_KEY=your-openai-api-key-here
ANTHROPIC_API_KEY=your-anthropic-api-key-here
NODE_ENV=development
```

**Important Notes:**
- The `DATABASE_URL` uses port **6543** with `pgbouncer=true` (transaction pooler for serverless)
- The `DIRECT_URL` uses port **5432** (direct connection for migrations)
- Don't commit `.env` to Git (it's in `.gitignore`)

## Step 4: Run Database Migration

Now migrate your schema to Supabase:

```bash
# Generate Prisma client for PostgreSQL
npx prisma generate

# Push schema to Supabase (creates all tables)
npx prisma db push
```

You should see output like:
```
✔ Database synchronized with Prisma schema
✔ Generated Prisma Client
```

## Step 5: Verify Database in Supabase

1. Go to **Table Editor** in your Supabase dashboard
2. You should see all your tables:
   - User
   - Account
   - Session
   - VerificationToken
   - UserIdentity
   - VisionProfile
   - DailyEmotionalState
   - DailyActionSession

## Step 6: Test Your App

```bash
# Start development server
npm run dev
```

Visit `http://localhost:3000` and:
1. Create a new account
2. Complete onboarding
3. Log a daily session
4. Check that data persists

## Step 7: Verify Data in Supabase

1. Go to **Table Editor** in Supabase
2. Click on the **User** table
3. You should see your test user account

## Production Deployment (Vercel)

When deploying to Vercel:

1. Go to your Vercel project settings
2. Navigate to **Environment Variables**
3. Add these variables:
   ```
   DATABASE_URL=postgresql://postgres.[REF]:[PASSWORD]@[HOST]:6543/postgres?pgbouncer=true
   DIRECT_URL=postgresql://postgres.[REF]:[PASSWORD]@[HOST]:5432/postgres
   NEXTAUTH_URL=https://your-domain.vercel.app
   NEXTAUTH_SECRET=[your-secret]
   OPENAI_API_KEY=[your-key]
   ```

4. Redeploy your app

## Troubleshooting

### Error: "Can't reach database server"
- Check your connection strings are correct
- Ensure you replaced `[YOUR-PASSWORD]` with actual password
- Verify your Supabase project is active (not paused)

### Error: "Connection pool timeout"
- You might be using DIRECT_URL for app runtime
- Make sure DATABASE_URL uses port 6543 with pgbouncer=true

### Error: "SSL connection required"
- Add `?sslmode=require` to your connection string if needed
- Supabase requires SSL by default

### Tables not created
- Run `npx prisma db push` again
- Check Supabase logs in dashboard > Logs

## Supabase Features You Get

With Supabase, you also get for free:

- **Row Level Security (RLS)** - Add later for extra security
- **Realtime subscriptions** - For live updates
- **Auto-generated REST API** - Direct database access
- **Database backups** - Automatic daily backups
- **Auth UI** - Pre-built auth components (optional)
- **Storage** - For file uploads (future feature)

## Cost Breakdown

**Free Tier Limits:**
- 500MB database storage
- 2GB bandwidth/month
- 50,000 monthly active users
- 500MB file storage

**Pro Tier ($25/month):**
- 8GB database storage
- 50GB bandwidth
- 100,000 monthly active users
- 100GB file storage

For your MVP with ~100-1000 users, Free tier should be sufficient!

## Next Steps

Once Supabase is connected:

1. ✅ Authentication system (DONE)
2. ✅ PostgreSQL database (DONE)
3. ⏳ Add error tracking (Sentry)
4. ⏳ Add input validation (Zod)
5. ⏳ Add API rate limiting
6. ⏳ Deploy to Vercel

Your app is now 80% production-ready!
