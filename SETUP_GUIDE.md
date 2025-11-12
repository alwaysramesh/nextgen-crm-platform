# Quick Setup Guide

## Prerequisites

- Node.js v16 or higher
- PostgreSQL v14 or higher
- npm or yarn
- Docker (optional, for containerized setup)

## Option 1: Local Setup (Without Docker)

### Step 1: Clone and Install Backend

```bash
cd backend
npm install
```

### Step 2: Configure Environment

```bash
cp .env.example .env
```

Edit `.env` with your PostgreSQL credentials:
```
PORT=5000
NODE_ENV=development

DB_HOST=localhost
DB_PORT=5432
DB_NAME=crm_db
DB_USER=postgres
DB_PASSWORD=your_password

JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRE=7d
```

### Step 3: Create Database

```bash
# Connect to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE crm_db;
\q
```

### Step 4: Run Migrations

```bash
npm run migrate
```

### Step 5: Start Backend

```bash
npm run dev
```

Backend should now be running on `http://localhost:5000`

### Step 6: Install Frontend

```bash
cd ../frontend
npm install
```

### Step 7: Configure Frontend Environment

```bash
cp .env.example .env
```

Edit `.env`:
```
REACT_APP_API_URL=http://localhost:5000/api/v1
```

### Step 8: Start Frontend

```bash
npm start
```

Frontend should now be running on `http://localhost:3000`

## Option 2: Docker Setup (Recommended)

### Step 1: Start All Services

```bash
docker-compose up -d
```

This will start:
- PostgreSQL on port 5432
- Backend API on port 5000
- Frontend on port 3000

### Step 2: Run Migrations

```bash
docker-compose exec backend npm run migrate
```

### Step 3: Access Application

Open `http://localhost:3000` in your browser

## Creating Your First User

### Option 1: Using API

```bash
curl -X POST http://localhost:5000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Admin User",
    "email": "admin@crm.com",
    "password": "admin123",
    "role": "Admin"
  }'
```

### Option 2: Using Frontend

1. Go to `http://localhost:3000/login`
2. Since there's no register page in the UI, use the API method above first
3. Then login with your credentials

## Testing the API

### Health Check

```bash
curl http://localhost:5000/health
```

### Login

```bash
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@crm.com",
    "password": "admin123"
  }'
```

Save the returned token for authenticated requests.

### Create a Lead

```bash
curl -X POST http://localhost:5000/api/v1/leads \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "name": "John Smith",
    "company": "Tech Startup Inc",
    "email": "john@techstartup.com",
    "phone": "+1234567890",
    "lead_source": "Website"
  }'
```

## Troubleshooting

### Database Connection Issues

1. Verify PostgreSQL is running:
```bash
# Windows
sc query postgresql-x64-14

# Check connection
psql -U postgres -h localhost
```

2. Check database exists:
```sql
\l
```

### Port Already in Use

If port 5000 or 3000 is already in use:

1. Change backend port in `.env`:
```
PORT=5001
```

2. Update frontend `.env`:
```
REACT_APP_API_URL=http://localhost:5001/api/v1
```

### Module Not Found Errors

```bash
# Backend
cd backend
rm -rf node_modules package-lock.json
npm install

# Frontend
cd frontend
rm -rf node_modules package-lock.json
npm install
```

### Docker Issues

```bash
# Stop all containers
docker-compose down

# Remove volumes and restart
docker-compose down -v
docker-compose up -d

# View logs
docker-compose logs -f backend
docker-compose logs -f frontend
```

## Default Test Users

After setup, create these users for testing different roles:

1. **Admin**
   - Email: admin@crm.com
   - Password: admin123
   - Role: Admin

2. **Manager**
   - Email: manager@crm.com
   - Password: manager123
   - Role: Manager

3. **Sales Executive**
   - Email: sales@crm.com
   - Password: sales123
   - Role: Sales Executive

## Next Steps

1. Explore the Dashboard at `/dashboard`
2. Create leads at `/leads`
3. View lead details and add activities
4. Check real-time notifications
5. Review API documentation in `API_DOCUMENTATION.md`
6. Study the ER diagram in `ER_DIAGRAM.md`

## Production Deployment

For production deployment:

1. Set `NODE_ENV=production` in backend
2. Use strong JWT_SECRET
3. Enable HTTPS
4. Use managed PostgreSQL (AWS RDS, Heroku Postgres, etc.)
5. Build frontend: `npm run build`
6. Serve frontend with nginx or similar
7. Use environment variables for all secrets
8. Enable CORS only for your frontend domain
9. Set up monitoring and logging
10. Regular database backups

## Support

For issues or questions, refer to:
- API Documentation: `API_DOCUMENTATION.md`
- ER Diagram: `ER_DIAGRAM.md`
- Main README: `README.md`
