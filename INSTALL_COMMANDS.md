# Installation Commands - Copy & Paste Ready

## 🚀 Quick Start with Docker (Recommended)

```bash
# Clone the repository (if from GitHub)
git clone <repository-url>
cd next-gen-crm

# Start all services
docker-compose up -d

# Wait for services to start (30 seconds)
timeout /t 30

# Run database migrations
docker-compose exec backend npm run migrate

# View logs
docker-compose logs -f

# Access the application
# Frontend: http://localhost:3000
# Backend: http://localhost:5000
```

## 💻 Local Development Setup

### Step 1: Install Backend

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create environment file
copy .env.example .env

# Edit .env file with your database credentials
notepad .env
```

### Step 2: Setup PostgreSQL Database

```bash
# Connect to PostgreSQL (adjust path if needed)
psql -U postgres

# In PostgreSQL prompt:
CREATE DATABASE crm_db;
\q
```

### Step 3: Run Backend Migrations

```bash
# Still in backend directory
npm run migrate

# Start backend server
npm run dev

# Backend should now be running on http://localhost:5000
```

### Step 4: Install Frontend

```bash
# Open new terminal
cd frontend

# Install dependencies
npm install

# Create environment file
copy .env.example .env

# Start frontend
npm start

# Frontend should open automatically at http://localhost:3000
```

## 🔑 Create First User

### Using cURL (Windows CMD)

```bash
curl -X POST http://localhost:5000/api/v1/auth/register ^
  -H "Content-Type: application/json" ^
  -d "{\"name\":\"Admin User\",\"email\":\"admin@crm.com\",\"password\":\"admin123\",\"role\":\"Admin\"}"
```

### Using PowerShell

```powershell
$body = @{
    name = "Admin User"
    email = "admin@crm.com"
    password = "admin123"
    role = "Admin"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:5000/api/v1/auth/register" `
    -Method Post `
    -Body $body `
    -ContentType "application/json"
```

### Using Postman

```
POST http://localhost:5000/api/v1/auth/register
Content-Type: application/json

{
  "name": "Admin User",
  "email": "admin@crm.com",
  "password": "admin123",
  "role": "Admin"
}
```

## 📦 Install All Dependencies

### Backend Dependencies

```bash
cd backend
npm install express pg pg-hstore sequelize bcryptjs jsonwebtoken dotenv cors socket.io express-validator nodemailer
npm install --save-dev nodemon jest supertest
```

### Frontend Dependencies

```bash
cd frontend
npm install react react-dom react-router-dom axios socket.io-client chart.js react-chartjs-2
npm install --save-dev react-scripts
```

## 🧪 Run Tests

```bash
# Backend tests
cd backend
npm test

# With coverage
npm test -- --coverage

# Watch mode
npm test -- --watch
```

## 🐳 Docker Commands

### Start Services

```bash
# Start in detached mode
docker-compose up -d

# Start with logs
docker-compose up

# Start specific service
docker-compose up -d backend
```

### Stop Services

```bash
# Stop all services
docker-compose down

# Stop and remove volumes
docker-compose down -v
```

### View Logs

```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f postgres
```

### Rebuild Containers

```bash
# Rebuild all
docker-compose build

# Rebuild without cache
docker-compose build --no-cache

# Rebuild and start
docker-compose up -d --build
```

### Execute Commands in Containers

```bash
# Run migrations
docker-compose exec backend npm run migrate

# Access backend shell
docker-compose exec backend sh

# Access PostgreSQL
docker-compose exec postgres psql -U postgres -d crm_db
```

## 🗄️ Database Commands

### PostgreSQL Setup

```bash
# Start PostgreSQL service (Windows)
net start postgresql-x64-14

# Connect to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE crm_db;

# List databases
\l

# Connect to database
\c crm_db

# List tables
\dt

# Describe table
\d users

# Exit
\q
```

### Database Queries

```sql
-- View all users
SELECT * FROM users;

-- View all leads
SELECT * FROM leads;

-- View leads with owner names
SELECT l.*, u.name as owner_name 
FROM leads l 
JOIN users u ON l.owner_id = u.user_id;

-- View activities for a lead
SELECT * FROM activities WHERE lead_id = 1 ORDER BY "createdAt" DESC;

-- Count leads by status
SELECT status, COUNT(*) FROM leads GROUP BY status;
```

## 🔧 Troubleshooting Commands

### Check if Ports are in Use

```bash
# Windows - Check port 5000
netstat -ano | findstr :5000

# Check port 3000
netstat -ano | findstr :3000

# Check port 5432
netstat -ano | findstr :5432
```

### Kill Process on Port

```bash
# Windows - Kill process by PID
taskkill /PID <PID> /F

# Example: taskkill /PID 12345 /F
```

### Clear Node Modules

```bash
# Backend
cd backend
rmdir /s /q node_modules
del package-lock.json
npm install

# Frontend
cd frontend
rmdir /s /q node_modules
del package-lock.json
npm install
```

### Reset Database

```bash
# Connect to PostgreSQL
psql -U postgres

# Drop and recreate database
DROP DATABASE crm_db;
CREATE DATABASE crm_db;
\q

# Run migrations again
cd backend
npm run migrate
```

### Docker Cleanup

```bash
# Stop all containers
docker-compose down

# Remove all containers
docker-compose down -v

# Remove all images
docker-compose down --rmi all

# Clean Docker system
docker system prune -a
```

## 📊 Test API Endpoints

### Health Check

```bash
curl http://localhost:5000/health
```

### Register User

```bash
curl -X POST http://localhost:5000/api/v1/auth/register ^
  -H "Content-Type: application/json" ^
  -d "{\"name\":\"Test User\",\"email\":\"test@example.com\",\"password\":\"test123\",\"role\":\"Sales Executive\"}"
```

### Login

```bash
curl -X POST http://localhost:5000/api/v1/auth/login ^
  -H "Content-Type: application/json" ^
  -d "{\"email\":\"test@example.com\",\"password\":\"test123\"}"
```

### Get Leads (Replace TOKEN)

```bash
curl -X GET http://localhost:5000/api/v1/leads ^
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Create Lead (Replace TOKEN)

```bash
curl -X POST http://localhost:5000/api/v1/leads ^
  -H "Content-Type: application/json" ^
  -H "Authorization: Bearer YOUR_TOKEN_HERE" ^
  -d "{\"name\":\"John Smith\",\"company\":\"Tech Corp\",\"email\":\"john@techcorp.com\",\"phone\":\"+1234567890\",\"lead_source\":\"Website\"}"
```

## 🚀 Production Deployment

### Build Frontend for Production

```bash
cd frontend
npm run build

# Output will be in frontend/build directory
```

### Start Backend in Production Mode

```bash
cd backend
set NODE_ENV=production
npm start
```

### Environment Variables for Production

```bash
# Backend .env
PORT=5000
NODE_ENV=production
DB_HOST=your-production-db-host
DB_PORT=5432
DB_NAME=crm_db
DB_USER=your-db-user
DB_PASSWORD=your-secure-password
JWT_SECRET=your-very-secure-secret-key-here
JWT_EXPIRE=7d
```

## 📝 Git Commands (If Using Version Control)

```bash
# Initialize repository
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: Next-Gen CRM System"

# Add remote
git remote add origin <your-repo-url>

# Push to GitHub
git push -u origin main
```

## 🎯 Quick Test Workflow

```bash
# 1. Start services
docker-compose up -d

# 2. Wait and run migrations
timeout /t 30
docker-compose exec backend npm run migrate

# 3. Create admin user
curl -X POST http://localhost:5000/api/v1/auth/register ^
  -H "Content-Type: application/json" ^
  -d "{\"name\":\"Admin\",\"email\":\"admin@crm.com\",\"password\":\"admin123\",\"role\":\"Admin\"}"

# 4. Open browser
start http://localhost:3000

# 5. Login with admin@crm.com / admin123
```

## 📚 Useful NPM Scripts

### Backend

```bash
npm start          # Start production server
npm run dev        # Start development server with nodemon
npm run migrate    # Run database migrations
npm test           # Run tests
npm test -- --watch # Run tests in watch mode
```

### Frontend

```bash
npm start          # Start development server
npm run build      # Build for production
npm test           # Run tests
npm run eject      # Eject from create-react-app (not recommended)
```

---

**All commands tested on Windows with CMD/PowerShell**
**For Linux/Mac, adjust commands accordingly (remove ^ line continuation, use export instead of set, etc.)**
