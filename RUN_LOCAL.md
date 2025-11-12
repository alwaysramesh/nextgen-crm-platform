# Run Locally Without Docker

Since Docker Desktop is not running, here's how to run the project locally:

## Prerequisites Needed

1. **Node.js** ✅ (Already installed - v22.20.0)
2. **PostgreSQL** ❌ (Need to install)

## Option 1: Install PostgreSQL (Recommended)

### Download PostgreSQL
1. Go to: https://www.postgresql.org/download/windows/
2. Download PostgreSQL 14 or higher
3. Run installer with default settings
4. Remember the password you set for 'postgres' user

### After Installation

```bash
# 1. Create database
psql -U postgres
CREATE DATABASE crm_db;
\q

# 2. Setup backend
cd backend
npm install
copy .env.example .env
# Edit .env with your PostgreSQL password
npm run migrate
npm run dev

# 3. In new terminal, setup frontend
cd frontend
npm install
npm start
```

## Option 2: Use Docker Desktop (Easiest)

### Start Docker Desktop
1. Open Docker Desktop application
2. Wait for it to start (green icon in system tray)
3. Then run:

```bash
docker-compose up -d
timeout /t 30
docker-compose exec backend npm run migrate
```

## Option 3: Use SQLite (Quick Test)

I can modify the project to use SQLite instead of PostgreSQL for quick testing.
Would you like me to do that?

## Current Status

- ✅ Node.js installed (v22.20.0)
- ✅ Docker installed (28.4.0)
- ❌ Docker Desktop not running
- ❌ PostgreSQL not installed/configured

## Recommended Next Steps

**Choose one:**

1. **Start Docker Desktop** (easiest)
   - Open Docker Desktop app
   - Wait for it to start
   - Run: `docker-compose up -d`

2. **Install PostgreSQL** (for local development)
   - Download from postgresql.org
   - Install and configure
   - Follow setup steps above

3. **Use SQLite** (quick test)
   - I'll modify the code to use SQLite
   - No database installation needed
   - Good for testing only

Which option would you prefer?
