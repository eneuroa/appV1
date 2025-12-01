# How to Get Your Supabase Connection Strings

## The Problem
Your Supabase credentials are not authenticating. This usually means:
1. The password is incorrect
2. The project reference ID is wrong
3. The Supabase project is paused or deleted

## Solution: Get Fresh Connection Strings

### Step 1: Go to Your Supabase Dashboard
1. Visit: https://supabase.com/dashboard
2. Sign in with your account
3. Find your project: **rndrpdswurfgwsoeuxpi**

### Step 2: Get the Connection Strings
1. Click on your project
2. Go to **Project Settings** (gear icon in sidebar)
3. Click **Database** in the left menu
4. Scroll down to **Connection string** section
5. You'll see two modes: **Transaction** and **Session**

### Step 3: Copy the Correct Strings

#### For DATABASE_URL (Transaction Pooler):
1. Select **Transaction** mode
2. Select **Connection string**
3. Copy the full string - it should look like:
   ```
   postgresql://postgres.rndrpdswurfgwsoeuxpi:[YOUR-PASSWORD]@aws-0-us-east-1.pooler.supabase.com:6543/postgres
   ```
4. **IMPORTANT:** Replace `[YOUR-PASSWORD]` with your actual database password
5. Add `?pgbouncer=true&connection_limit=1` at the end

**Example:**
```
DATABASE_URL="postgresql://postgres.rndrpdswurfgwsoeuxpi:MyActualPassword123@aws-0-us-east-1.pooler.supabase.com:6543/postgres?pgbouncer=true&connection_limit=1"
```

#### For DIRECT_URL (Direct Connection):
1. Select **Session** mode
2. Select **Connection string**
3. Copy the full string - it should look like:
   ```
   postgresql://postgres.rndrpdswurfgwsoeuxpi:[YOUR-PASSWORD]@aws-0-us-east-1.compute-1.amazonaws.com:5432/postgres
   ```
4. **IMPORTANT:** Replace `[YOUR-PASSWORD]` with your actual database password

**Example:**
```
DIRECT_URL="postgresql://postgres.rndrpdswurfgwsoeuxpi:MyActualPassword123@aws-0-us-east-1.compute-1.amazonaws.com:5432/postgres"
```

### Step 4: Can't Find Your Password?

If you don't remember your database password:

1. In Supabase Dashboard, go to **Project Settings** → **Database**
2. Click **Reset database password**
3. Generate a new strong password (or create your own)
4. **Save this password securely!**
5. Wait 2-3 minutes for the password to update
6. Use this new password in your connection strings

### Step 5: Update Your .env File

Once you have the correct connection strings, update your `.env` file:

```bash
# Database - Supabase PostgreSQL
DATABASE_URL="postgresql://postgres.rndrpdswurfgwsoeuxpi:[YOUR-ACTUAL-PASSWORD]@aws-0-us-east-1.pooler.supabase.com:6543/postgres?pgbouncer=true&connection_limit=1"
DIRECT_URL="postgresql://postgres.rndrpdswurfgwsoeuxpi:[YOUR-ACTUAL-PASSWORD]@aws-0-us-east-1.compute-1.amazonaws.com:5432/postgres"
```

### Step 6: Test the Connection

After updating `.env`, run:

```bash
npx prisma db push
```

If successful, you'll see:
```
✔ Database synchronized with Prisma schema
✔ Generated Prisma Client
```

## Common Issues

### "Authentication failed"
- Double-check your password is correct (no typos)
- Make sure you replaced `[YOUR-PASSWORD]` with actual password
- Try resetting your database password in Supabase dashboard

### "Tenant or user not found"
- Your project reference might be wrong
- Check the connection string format matches what's in Supabase dashboard
- Make sure your Supabase project is active (not paused)

### "Can't reach database server"
- Check your internet connection
- Verify the region/host in the connection string
- Make sure your Supabase project is running (Free tier projects pause after inactivity)

## Alternative: Use SQLite Locally

If you just want to test the app locally without Supabase:

1. Edit `prisma/schema.prisma`:
   ```prisma
   datasource db {
     provider = "sqlite"
     url      = env("DATABASE_URL")
     // directUrl = env("DIRECT_URL")  // Comment this out
   }
   ```

2. Update `.env`:
   ```bash
   DATABASE_URL="file:./dev.db"
   ```

3. Run:
   ```bash
   npx prisma db push
   npm run dev
   ```

---

**Need more help?** Check the main [SUPABASE_SETUP.md](SUPABASE_SETUP.md) guide.
