# How to Run Eneuroa with Supabase

## Current Status
Your `.env` file is missing the Supabase connection strings. Follow these steps:

## Step 1: Get Your Supabase Credentials

1. Go to [https://supabase.com/dashboard](https://supabase.com/dashboard)
2. Create a new project (if you haven't):
   - Project name: `eneuroa`
   - Database password: Choose a strong password (save it!)
   - Region: Choose closest to you
   - Wait ~2 minutes for provisioning

3. Once ready, go to **Project Settings** (gear icon) → **Database**
4. Scroll to **Connection string** section
5. Copy BOTH connection strings (you'll need to replace `[YOUR-PASSWORD]`)

## Step 2: Update Your `.env` File

Open your `.env` file and add these two lines with YOUR actual Supabase values:

```bash
# Replace [YOUR-PASSWORD] and [YOUR-PROJECT-REF] with actual values
DATABASE_URL="postgresql://postgres.[YOUR-PROJECT-REF]:[YOUR-PASSWORD]@aws-0-us-east-1.pooler.supabase.com:6543/postgres?pgbouncer=true"
DIRECT_URL="postgresql://postgres.[YOUR-PROJECT-REF]:[YOUR-PASSWORD]@aws-0-us-east-1.compute.amazonaws.com:5432/postgres"
```

**Example (don't copy this, use YOUR values):**
```bash
DATABASE_URL="postgresql://postgres.abcdefghijklmnop:MySecurePass123@aws-0-us-east-1.pooler.supabase.com:6543/postgres?pgbouncer=true"
DIRECT_URL="postgresql://postgres.abcdefghijklmnop:MySecurePass123@aws-0-us-east-1.compute.amazonaws.com:5432/postgres"
```

## Step 3: Run Database Migration

Once you've updated `.env`, run:

```bash
npx prisma db push
```

This will create all the tables in your Supabase database.

## Step 4: Start the App

```bash
npm run dev
```

Visit: `http://localhost:3000`

## Alternative: Use SQLite for Local Testing

If you want to test locally with SQLite first (before Supabase):

1. In your `.env` file, comment out Supabase and use SQLite:
   ```bash
   # Supabase (comment these out for local dev)
   # DATABASE_URL="postgresql://..."
   # DIRECT_URL="postgresql://..."

   # SQLite (uncomment for local dev)
   DATABASE_URL="file:./dev.db"
   ```

2. Update `prisma/schema.prisma`:
   ```prisma
   datasource db {
     provider = "sqlite"
     url      = env("DATABASE_URL")
     // directUrl = env("DIRECT_URL")  // comment this out
   }
   ```

3. Run migration:
   ```bash
   npx prisma db push --force-reset
   ```

4. Start app:
   ```bash
   npm run dev
   ```

## Troubleshooting

### Error: "Environment variable not found: DIRECT_URL"
- Make sure you added `DIRECT_URL` to your `.env` file
- Restart your terminal/editor after editing `.env`

### Error: "Can't reach database server"
- Check your Supabase password is correct
- Ensure your Supabase project is active (not paused)
- Verify the connection string format

### File Locking Errors (Windows)
- Close all Node processes: `taskkill /F /IM node.exe`
- Wait a few seconds, then try again

## Next Steps

Once running:
1. Create an account (signup)
2. Complete onboarding
3. Log a daily session
4. Check your Supabase dashboard to see the data!

Need help? Check [SUPABASE_SETUP.md](SUPABASE_SETUP.md) for detailed setup instructions.
