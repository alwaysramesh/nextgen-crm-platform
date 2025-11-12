# Quick Reference Guide

## 🚀 Common Commands

### Docker Commands

```bash
# Start all services
docker-compose up -d

# Stop all services
docker-compose down

# View logs
docker-compose logs -f backend
docker-compose logs -f frontend

# Restart a service
docker-compose restart backend

# Run migrations
docker-compose exec backend npm run migrate

# Access backend shell
docker-compose exec backend sh

# Rebuild containers
docker-compose up -d --build
```

### Backend Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Start production server
npm start

# Run migrations
npm run migrate

# Run tests
npm test

# Run tests with coverage
npm test -- --coverage
```

### Frontend Commands

```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build

# Run tests
npm test
```

### Database Commands

```bash
# Connect to PostgreSQL
psql -U postgres -h localhost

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

## 🔑 API Testing with cURL

### Register User
```bash
curl -X POST http://localhost:5000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "role": "Sales Executive"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Get Leads (with auth)
```bash
curl -X GET http://localhost:5000/api/v1/leads \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Create Lead
```bash
curl -X POST http://localhost:5000/api/v1/leads \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "name": "Jane Smith",
    "company": "Tech Corp",
    "email": "jane@techcorp.com",
    "phone": "+1234567890",
    "lead_source": "Website"
  }'
```

### Update Lead Status
```bash
curl -X PUT http://localhost:5000/api/v1/leads/1 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{"status": "Contacted"}'
```

### Add Activity
```bash
curl -X POST http://localhost:5000/api/v1/activities/leads/1/activities \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "type": "Call",
    "description": "Initial contact call completed"
  }'
```

### Get Analytics
```bash
curl -X GET http://localhost:5000/api/v1/analytics/summary \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## 🔧 Environment Variables

### Backend (.env)
```env
PORT=5000
NODE_ENV=development
DB_HOST=localhost
DB_PORT=5432
DB_NAME=crm_db
DB_USER=postgres
DB_PASSWORD=your_password
JWT_SECRET=your_super_secret_key
JWT_EXPIRE=7d
```

### Frontend (.env)
```env
REACT_APP_API_URL=http://localhost:5000/api/v1
```

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Windows - Find process using port
netstat -ano | findstr :5000

# Kill process
taskkill /PID <PID> /F
```

### Database Connection Failed
```bash
# Check PostgreSQL is running
sc query postgresql-x64-14

# Start PostgreSQL
net start postgresql-x64-14
```

### Module Not Found
```bash
# Clear and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Docker Issues
```bash
# Remove all containers and volumes
docker-compose down -v

# Rebuild from scratch
docker-compose build --no-cache
docker-compose up -d
```

## 📊 Default Test Data

### Test Users
```javascript
// Admin
{ email: "admin@crm.com", password: "admin123", role: "Admin" }

// Manager
{ email: "manager@crm.com", password: "manager123", role: "Manager" }

// Sales Executive
{ email: "sales@crm.com", password: "sales123", role: "Sales Executive" }
```

### Lead Statuses
- New
- Contacted
- Qualified
- Closed
- Lost

### Activity Types
- Note
- Call
- Meeting
- Follow-up
- Status Change

## 🌐 URLs

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- API Health: http://localhost:5000/health
- PostgreSQL: localhost:5432

## 📁 Important Files

### Configuration
- `backend/.env` - Backend environment variables
- `frontend/.env` - Frontend environment variables
- `docker-compose.yml` - Docker configuration

### Documentation
- `README.md` - Main documentation
- `SETUP_GUIDE.md` - Setup instructions
- `API_DOCUMENTATION.md` - API reference
- `ER_DIAGRAM.md` - Database schema

### Entry Points
- `backend/server.js` - Backend entry
- `frontend/src/index.js` - Frontend entry

## 🔐 Security Notes

- Never commit `.env` files
- Use strong JWT_SECRET in production
- Change default passwords
- Enable HTTPS in production
- Restrict CORS to your domain
- Regular security updates

## 📈 Performance Tips

1. Use pagination for large datasets
2. Add database indexes on frequently queried columns
3. Enable connection pooling
4. Use caching for static data
5. Optimize images and assets
6. Enable gzip compression

## 🚀 Deployment Checklist

- [ ] Set NODE_ENV=production
- [ ] Use strong secrets
- [ ] Configure CORS properly
- [ ] Enable HTTPS
- [ ] Set up database backups
- [ ] Configure monitoring
- [ ] Set up error logging
- [ ] Test all endpoints
- [ ] Load testing
- [ ] Security audit

## 📞 Support

For issues:
1. Check documentation
2. Review error logs
3. Search existing issues
4. Create new issue with details

---

**Quick Reference for Next-Gen CRM System**
