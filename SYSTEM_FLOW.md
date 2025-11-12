# System Flow Diagrams

## 🔄 Complete System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         CLIENT LAYER                         │
│  ┌──────────────────────────────────────────────────────┐   │
│  │              React Frontend (Port 3000)               │   │
│  │  ┌────────┐  ┌────────┐  ┌────────┐  ┌────────┐    │   │
│  │  │ Login  │  │Dashboard│  │ Leads  │  │ Detail │    │   │
│  │  └────────┘  └────────┘  └────────┘  └────────┘    │   │
│  │                                                       │   │
│  │  ┌──────────────────────────────────────────────┐   │   │
│  │  │         Context API (Global State)           │   │   │
│  │  │  • AuthContext  • SocketContext              │   │   │
│  │  └──────────────────────────────────────────────┘   │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                            │
                            │ HTTP/REST + WebSocket
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                        SERVER LAYER                          │
│  ┌──────────────────────────────────────────────────────┐   │
│  │           Express.js Backend (Port 5000)             │   │
│  │                                                       │   │
│  │  ┌────────────────────────────────────────────────┐ │   │
│  │  │              Middleware Layer                   │ │   │
│  │  │  • CORS  • JSON Parser  • JWT Auth             │ │   │
│  │  └────────────────────────────────────────────────┘ │   │
│  │                                                       │   │
│  │  ┌────────────────────────────────────────────────┐ │   │
│  │  │              Routes Layer                       │ │   │
│  │  │  /auth  /leads  /activities  /notifications    │ │   │
│  │  └────────────────────────────────────────────────┘ │   │
│  │                                                       │   │
│  │  ┌────────────────────────────────────────────────┐ │   │
│  │  │            Controllers Layer                    │ │   │
│  │  │  Business Logic & Request Handling             │ │   │
│  │  └────────────────────────────────────────────────┘ │   │
│  │                                                       │   │
│  │  ┌────────────────────────────────────────────────┐ │   │
│  │  │              Models Layer                       │ │   │
│  │  │  Sequelize ORM with Associations               │ │   │
│  │  └────────────────────────────────────────────────┘ │   │
│  │                                                       │   │
│  │  ┌────────────────────────────────────────────────┐ │   │
│  │  │            Socket.io Server                     │ │   │
│  │  │  Real-time Notifications & Updates             │ │   │
│  │  └────────────────────────────────────────────────┘ │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                            │
                            │ SQL Queries
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                       DATABASE LAYER                         │
│  ┌──────────────────────────────────────────────────────┐   │
│  │         PostgreSQL Database (Port 5432)              │   │
│  │                                                       │   │
│  │  ┌────────┐  ┌────────┐  ┌────────┐  ┌────────┐    │   │
│  │  │ users  │  │ leads  │  │activity│  │notific.│    │   │
│  │  └────────┘  └────────┘  └────────┘  └────────┘    │   │
│  │       │          │            │            │         │   │
│  │       └──────────┴────────────┴────────────┘         │   │
│  │              Foreign Key Relationships               │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

## 🔐 Authentication Flow

```
┌──────────┐
│  User    │
└────┬─────┘
     │
     │ 1. Enter credentials
     ▼
┌──────────────────┐
│   Login Page     │
└────┬─────────────┘
     │
     │ 2. POST /api/v1/auth/login
     ▼
┌──────────────────┐
│ Auth Controller  │
└────┬─────────────┘
     │
     │ 3. Verify credentials
     ▼
┌──────────────────┐
│   User Model     │
│ (Bcrypt compare) │
└────┬─────────────┘
     │
     │ 4. Generate JWT
     ▼
┌──────────────────┐
│  JWT Token       │
└────┬─────────────┘
     │
     │ 5. Return token + user data
     ▼
┌──────────────────┐
│  AuthContext     │
│ (Store in state) │
└────┬─────────────┘
     │
     │ 6. Save to localStorage
     │ 7. Set Authorization header
     ▼
┌──────────────────┐
│  Redirect to     │
│   Dashboard      │
└──────────────────┘
```

## 📊 Lead Management Flow

```
┌──────────┐
│  User    │
└────┬─────┘
     │
     │ 1. Click "New Lead"
     ▼
┌──────────────────┐
│  Lead Form       │
│  (Modal)         │
└────┬─────────────┘
     │
     │ 2. Fill details & submit
     ▼
┌──────────────────┐
│ POST /api/v1/    │
│     leads        │
└────┬─────────────┘
     │
     │ 3. Validate & create
     ▼
┌──────────────────┐
│ Lead Controller  │
└────┬─────────────┘
     │
     │ 4. Insert into DB
     ▼
┌──────────────────┐
│   Lead Model     │
└────┬─────────────┘
     │
     │ 5. Create activity log
     ▼
┌──────────────────┐
│ Activity Model   │
└────┬─────────────┘
     │
     │ 6. Emit Socket.io event
     ▼
┌──────────────────┐
│  Socket.io       │
│  notification    │
└────┬─────────────┘
     │
     │ 7. Real-time update
     ▼
┌──────────────────┐
│  Owner's UI      │
│  (Notification)  │
└────┬─────────────┘
     │
     │ 8. Refresh lead list
     ▼
┌──────────────────┐
│  Updated Leads   │
│     Page         │
└──────────────────┘
```

## 🔔 Real-time Notification Flow

```
┌──────────────────┐
│  Backend Event   │
│ (Lead assigned)  │
└────┬─────────────┘
     │
     │ 1. Create notification record
     ▼
┌──────────────────┐
│ Notification     │
│     Model        │
└────┬─────────────┘
     │
     │ 2. Emit Socket.io event
     ▼
┌──────────────────┐
│  Socket.io       │
│  emit('notify')  │
└────┬─────────────┘
     │
     │ 3. Send to user room
     ▼
┌──────────────────┐
│  WebSocket       │
│  Connection      │
└────┬─────────────┘
     │
     │ 4. Receive in frontend
     ▼
┌──────────────────┐
│ SocketContext    │
│ (Event listener) │
└────┬─────────────┘
     │
     │ 5. Update state
     ▼
┌──────────────────┐
│  Notifications   │
│     Array        │
└────┬─────────────┘
     │
     │ 6. Re-render UI
     ▼
┌──────────────────┐
│  Notification    │
│     Badge        │
│   (Updated)      │
└──────────────────┘
```

## 📈 Analytics Dashboard Flow

```
┌──────────┐
│  User    │
└────┬─────┘
     │
     │ 1. Navigate to /dashboard
     ▼
┌──────────────────┐
│ Dashboard Page   │
└────┬─────────────┘
     │
     │ 2. useEffect() on mount
     ▼
┌──────────────────┐
│ GET /api/v1/     │
│ analytics/summary│
└────┬─────────────┘
     │
     │ 3. Fetch analytics
     ▼
┌──────────────────┐
│ Analytics        │
│  Controller      │
└────┬─────────────┘
     │
     │ 4. Query database
     ├─────────────────┐
     │                 │
     ▼                 ▼
┌──────────┐    ┌──────────┐
│  Leads   │    │Activities│
│  Count   │    │  Count   │
└────┬─────┘    └────┬─────┘
     │                │
     │ 5. Aggregate   │
     └────────┬───────┘
              │
              ▼
┌──────────────────────┐
│  Analytics Data      │
│  • Leads by status   │
│  • Conversion rate   │
│  • Team performance  │
└────┬─────────────────┘
     │
     │ 6. Return JSON
     ▼
┌──────────────────┐
│  Dashboard       │
│  Component       │
└────┬─────────────┘
     │
     │ 7. Process data
     ▼
┌──────────────────┐
│  Chart.js        │
│  Visualization   │
└────┬─────────────┘
     │
     │ 8. Render charts
     ▼
┌──────────────────┐
│  Visual          │
│  Dashboard       │
└──────────────────┘
```

## 🔄 Activity Timeline Flow

```
┌──────────┐
│  User    │
└────┬─────┘
     │
     │ 1. View lead detail
     ▼
┌──────────────────┐
│ GET /api/v1/     │
│   leads/:id      │
└────┬─────────────┘
     │
     │ 2. Fetch lead + activities
     ▼
┌──────────────────┐
│ Lead Controller  │
└────┬─────────────┘
     │
     │ 3. Include activities
     ▼
┌──────────────────┐
│  Sequelize       │
│  Join Query      │
└────┬─────────────┘
     │
     │ 4. Return lead with activities
     ▼
┌──────────────────┐
│  LeadDetail      │
│    Component     │
└────┬─────────────┘
     │
     │ 5. Render timeline
     ▼
┌──────────────────┐
│  Timeline UI     │
│  (Chronological) │
└────┬─────────────┘
     │
     │ 6. User adds activity
     ▼
┌──────────────────┐
│ POST /api/v1/    │
│ activities/...   │
└────┬─────────────┘
     │
     │ 7. Create activity
     ▼
┌──────────────────┐
│ Activity Model   │
└────┬─────────────┘
     │
     │ 8. Emit Socket.io
     ▼
┌──────────────────┐
│  Real-time       │
│  Update          │
└────┬─────────────┘
     │
     │ 9. Refresh timeline
     ▼
┌──────────────────┐
│  Updated         │
│  Timeline        │
└──────────────────┘
```

## 🔒 Authorization Flow

```
┌──────────────────┐
│  API Request     │
│  with JWT token  │
└────┬─────────────┘
     │
     │ 1. Extract token from header
     ▼
┌──────────────────┐
│  Auth Middleware │
│  (protect)       │
└────┬─────────────┘
     │
     │ 2. Verify JWT
     ▼
┌──────────────────┐
│  jwt.verify()    │
└────┬─────────────┘
     │
     ├─── Invalid ──> 401 Unauthorized
     │
     │ 3. Valid - Decode user ID
     ▼
┌──────────────────┐
│  Find User       │
│  in Database     │
└────┬─────────────┘
     │
     ├─── Not Found ──> 401 Unauthorized
     │
     │ 4. User found - Attach to req
     ▼
┌──────────────────┐
│  req.user = user │
└────┬─────────────┘
     │
     │ 5. Check role (if needed)
     ▼
┌──────────────────┐
│  authorize()     │
│  middleware      │
└────┬─────────────┘
     │
     ├─── Wrong Role ──> 403 Forbidden
     │
     │ 6. Authorized - Continue
     ▼
┌──────────────────┐
│  Route Handler   │
│  (Controller)    │
└──────────────────┘
```

## 🗄️ Database Relationship Flow

```
┌─────────────────────────────────────────────────────────┐
│                    USERS TABLE                          │
│  user_id (PK) | name | email | password | role          │
└────┬────────────────────────────────────────────────────┘
     │
     │ owner_id (FK)
     │ 1:N relationship
     ▼
┌─────────────────────────────────────────────────────────┐
│                    LEADS TABLE                          │
│  lead_id (PK) | name | company | status | owner_id (FK) │
└────┬────────────────────────────────────────────────────┘
     │
     │ lead_id (FK)
     │ 1:N relationship
     ▼
┌─────────────────────────────────────────────────────────┐
│                 ACTIVITIES TABLE                        │
│  activity_id (PK) | lead_id (FK) | type | created_by    │
└─────────────────────────────────────────────────────────┘
     ▲
     │ created_by (FK)
     │ N:1 relationship
     │
┌────┴────────────────────────────────────────────────────┐
│                    USERS TABLE                          │
│  (Same as above - creates activities)                   │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│                NOTIFICATIONS TABLE                      │
│  notification_id (PK) | user_id (FK) | message | read   │
└─────────────────────────────────────────────────────────┘
     ▲
     │ user_id (FK)
     │ N:1 relationship
     │
┌────┴────────────────────────────────────────────────────┐
│                    USERS TABLE                          │
│  (Receives notifications)                               │
└─────────────────────────────────────────────────────────┘
```

## 🚀 Deployment Flow

```
┌──────────────────┐
│  Source Code     │
│  (GitHub)        │
└────┬─────────────┘
     │
     │ 1. Clone repository
     ▼
┌──────────────────┐
│  Local Machine   │
│  or Server       │
└────┬─────────────┘
     │
     │ 2. docker-compose up
     ▼
┌──────────────────────────────────────────┐
│         Docker Compose                   │
│  ┌────────────┐  ┌────────────┐         │
│  │ PostgreSQL │  │  Backend   │         │
│  │ Container  │  │ Container  │         │
│  └────────────┘  └────────────┘         │
│         │              │                 │
│         └──────┬───────┘                 │
│                │                         │
│         ┌──────┴────────┐               │
│         │   Frontend    │               │
│         │   Container   │               │
│         └───────────────┘               │
└──────────────────────────────────────────┘
     │
     │ 3. Services running
     ▼
┌──────────────────┐
│  Application     │
│  Ready           │
│  localhost:3000  │
└──────────────────┘
```

---

**Next-Gen CRM System - Complete Flow Documentation**
