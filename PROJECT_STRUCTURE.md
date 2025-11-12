# Project Structure

## Complete Directory Layout

```
next-gen-crm/
│
├── backend/                      # Express.js Backend
│   ├── config/
│   │   ├── database.js          # Sequelize database configuration
│   │   └── migrate.js           # Database migration script
│   │
│   ├── controllers/             # Request handlers
│   │   ├── authController.js    # Authentication logic
│   │   ├── leadController.js    # Lead CRUD operations
│   │   ├── activityController.js # Activity management
│   │   ├── notificationController.js # Notification handling
│   │   └── analyticsController.js # Dashboard analytics
│   │
│   ├── middleware/
│   │   └── auth.js              # JWT authentication & authorization
│   │
│   ├── models/                  # Sequelize models
│   │   ├── index.js             # Model associations
│   │   ├── User.js              # User model
│   │   ├── Lead.js              # Lead model
│   │   ├── Activity.js          # Activity model
│   │   └── Notification.js      # Notification model
│   │
│   ├── routes/                  # API routes
│   │   ├── auth.js              # /api/v1/auth/*
│   │   ├── leads.js             # /api/v1/leads/*
│   │   ├── activities.js        # /api/v1/activities/*
│   │   ├── notifications.js     # /api/v1/notifications/*
│   │   └── analytics.js         # /api/v1/analytics/*
│   │
│   ├── tests/                   # Jest tests
│   │   └── auth.test.js         # Authentication tests
│   │
│   ├── .env.example             # Environment variables template
│   ├── Dockerfile               # Docker configuration
│   ├── package.json             # Dependencies
│   └── server.js                # Express app entry point
│
├── frontend/                    # React Frontend
│   ├── public/
│   │   └── index.html           # HTML template
│   │
│   ├── src/
│   │   ├── components/          # Reusable components
│   │   │   ├── Layout.js        # Main layout with navbar
│   │   │   └── PrivateRoute.js  # Protected route wrapper
│   │   │
│   │   ├── context/             # React Context API
│   │   │   ├── AuthContext.js   # Authentication state
│   │   │   └── SocketContext.js # Socket.io connection
│   │   │
│   │   ├── pages/               # Page components
│   │   │   ├── Login.js         # Login page
│   │   │   ├── Dashboard.js     # Analytics dashboard
│   │   │   ├── Leads.js         # Leads list page
│   │   │   └── LeadDetail.js    # Lead detail & timeline
│   │   │
│   │   ├── services/
│   │   │   └── api.js           # Axios instance
│   │   │
│   │   ├── App.js               # Main app component
│   │   ├── App.css              # Global styles
│   │   ├── index.js             # React entry point
│   │   └── index.css            # Base styles
│   │
│   ├── .env.example             # Environment variables
│   ├── Dockerfile               # Docker configuration
│   └── package.json             # Dependencies
│
├── .gitignore                   # Git ignore rules
├── .vscode/                     # VS Code settings
├── docker-compose.yml           # Docker orchestration
├── README.md                    # Main documentation
├── API_DOCUMENTATION.md         # API reference
├── ER_DIAGRAM.md                # Database schema
├── SETUP_GUIDE.md               # Setup instructions
└── PROJECT_STRUCTURE.md         # This file
```

## Module Descriptions

### Backend Modules

#### Config
- **database.js**: Sequelize connection setup with PostgreSQL
- **migrate.js**: Script to sync database schema

#### Controllers
Business logic layer that processes requests:
- **authController**: User registration, login, JWT generation
- **leadController**: CRUD operations with role-based filtering
- **activityController**: Activity timeline management
- **notificationController**: User notification handling
- **analyticsController**: Dashboard metrics and reports

#### Middleware
- **auth.js**: JWT verification and role-based access control

#### Models
Sequelize ORM models with relationships:
- **User**: Authentication and user management
- **Lead**: Customer lead information
- **Activity**: Lead interaction history
- **Notification**: User notifications
- **index.js**: Defines all model associations

#### Routes
RESTful API endpoints organized by resource

#### Tests
Jest test suites for API endpoints

### Frontend Modules

#### Components
- **Layout**: Navigation bar and page wrapper
- **PrivateRoute**: Authentication guard for protected routes

#### Context
Global state management:
- **AuthContext**: User authentication state and methods
- **SocketContext**: Real-time WebSocket connection

#### Pages
- **Login**: User authentication
- **Dashboard**: Analytics with charts
- **Leads**: Lead list with search and filters
- **LeadDetail**: Lead information and activity timeline

#### Services
- **api.js**: Configured Axios instance for API calls

## Data Flow

### Authentication Flow
```
User → Login Page → AuthContext.login()
  → API /auth/login → JWT Token
  → Store in localStorage → Set Authorization header
  → Redirect to Dashboard
```

### Lead Creation Flow
```
User → Leads Page → Create Lead Form
  → API /leads (POST) → Create Lead in DB
  → Create Activity Log → Emit Socket.io notification
  → Update UI → Refresh lead list
```

### Real-time Notification Flow
```
Backend Event → Socket.io emit('notification')
  → SocketContext receives → Update notifications state
  → UI updates badge count
```

## Key Technologies

### Backend
- **Express.js**: Web framework
- **Sequelize**: PostgreSQL ORM
- **JWT**: Authentication tokens
- **Bcrypt**: Password hashing
- **Socket.io**: Real-time communication
- **Jest**: Testing framework

### Frontend
- **React**: UI library
- **React Router**: Client-side routing
- **Context API**: State management
- **Axios**: HTTP client
- **Socket.io-client**: WebSocket client
- **Chart.js**: Data visualization

### DevOps
- **Docker**: Containerization
- **Docker Compose**: Multi-container orchestration
- **PostgreSQL**: Relational database

## Environment Variables

### Backend (.env)
```
PORT=5000
NODE_ENV=development
DB_HOST=localhost
DB_PORT=5432
DB_NAME=crm_db
DB_USER=postgres
DB_PASSWORD=password
JWT_SECRET=secret_key
JWT_EXPIRE=7d
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000/api/v1
```

## API Versioning

All APIs are versioned under `/api/v1/` to allow future updates without breaking existing clients.

## Security Features

1. **Password Hashing**: Bcrypt with salt rounds
2. **JWT Authentication**: Secure token-based auth
3. **Role-Based Access Control**: Admin, Manager, Sales Executive
4. **Input Validation**: Express-validator middleware
5. **CORS Configuration**: Restricted origins
6. **SQL Injection Prevention**: Sequelize parameterized queries

## Performance Optimizations

1. **Database Indexing**: On frequently queried columns
2. **Pagination**: Limit query results
3. **Connection Pooling**: Sequelize pool configuration
4. **Lazy Loading**: React code splitting
5. **Caching**: JWT token in localStorage

## Scalability Considerations

1. **Stateless API**: Horizontal scaling ready
2. **Database Migrations**: Version-controlled schema
3. **Environment-based Config**: Easy deployment
4. **Docker Containers**: Consistent environments
5. **Modular Architecture**: Easy to extend
