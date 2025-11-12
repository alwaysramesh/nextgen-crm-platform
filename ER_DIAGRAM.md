# Entity Relationship Diagram

## Database Schema

### Users Table
```
users
├── user_id (PK, INTEGER, AUTO_INCREMENT)
├── name (STRING, NOT NULL)
├── email (STRING, UNIQUE, NOT NULL)
├── password (STRING, NOT NULL, HASHED)
├── role (ENUM: 'Admin', 'Manager', 'Sales Executive')
├── createdAt (TIMESTAMP)
└── updatedAt (TIMESTAMP)
```

### Leads Table
```
leads
├── lead_id (PK, INTEGER, AUTO_INCREMENT)
├── name (STRING, NOT NULL)
├── company (STRING)
├── email (STRING)
├── phone (STRING)
├── lead_source (STRING)
├── status (ENUM: 'New', 'Contacted', 'Qualified', 'Closed', 'Lost')
├── owner_id (FK → users.user_id, NOT NULL)
├── createdAt (TIMESTAMP)
└── updatedAt (TIMESTAMP)
```

### Activities Table
```
activities
├── activity_id (PK, INTEGER, AUTO_INCREMENT)
├── lead_id (FK → leads.lead_id, NOT NULL)
├── type (ENUM: 'Note', 'Call', 'Meeting', 'Follow-up', 'Status Change')
├── description (TEXT, NOT NULL)
├── created_by (FK → users.user_id, NOT NULL)
└── createdAt (TIMESTAMP)
```

### Notifications Table
```
notifications
├── notification_id (PK, INTEGER, AUTO_INCREMENT)
├── user_id (FK → users.user_id, NOT NULL)
├── message (TEXT, NOT NULL)
├── read_status (BOOLEAN, DEFAULT: false)
├── type (STRING)
└── createdAt (TIMESTAMP)
```

## Relationships

### One-to-Many Relationships

1. **User → Leads**
   - One user can own multiple leads
   - `users.user_id` ← `leads.owner_id`
   - Cascade: ON DELETE RESTRICT (prevent deletion of user with leads)

2. **Lead → Activities**
   - One lead can have multiple activities
   - `leads.lead_id` ← `activities.lead_id`
   - Cascade: ON DELETE CASCADE (delete activities when lead is deleted)

3. **User → Activities**
   - One user can create multiple activities
   - `users.user_id` ← `activities.created_by`
   - Cascade: ON DELETE RESTRICT

4. **User → Notifications**
   - One user can have multiple notifications
   - `users.user_id` ← `notifications.user_id`
   - Cascade: ON DELETE CASCADE

## Visual Representation

```
┌─────────────────┐
│     USERS       │
├─────────────────┤
│ user_id (PK)    │
│ name            │
│ email           │
│ password        │
│ role            │
└────────┬────────┘
         │
         │ 1:N (owns)
         │
         ▼
┌─────────────────┐
│     LEADS       │
├─────────────────┤
│ lead_id (PK)    │
│ name            │
│ company         │
│ email           │
│ phone           │
│ status          │
│ lead_source     │
│ owner_id (FK)   │◄────┐
└────────┬────────┘     │
         │              │
         │ 1:N          │ N:1
         │              │
         ▼              │
┌─────────────────┐     │
│   ACTIVITIES    │     │
├─────────────────┤     │
│ activity_id(PK) │     │
│ lead_id (FK)    │     │
│ type            │     │
│ description     │     │
│ created_by (FK) │─────┘
└─────────────────┘

         ┌────────────────┐
         │ NOTIFICATIONS  │
         ├────────────────┤
         │notification_id │
         │ user_id (FK)   │◄─── 1:N from USERS
         │ message        │
         │ read_status    │
         └────────────────┘
```

## Indexes

For optimal query performance, the following indexes are recommended:

1. **users**
   - PRIMARY KEY on `user_id`
   - UNIQUE INDEX on `email`

2. **leads**
   - PRIMARY KEY on `lead_id`
   - INDEX on `owner_id` (for filtering by owner)
   - INDEX on `status` (for filtering by status)
   - INDEX on `createdAt` (for sorting)

3. **activities**
   - PRIMARY KEY on `activity_id`
   - INDEX on `lead_id` (for fetching lead activities)
   - INDEX on `created_by`
   - INDEX on `createdAt` (for timeline sorting)

4. **notifications**
   - PRIMARY KEY on `notification_id`
   - INDEX on `user_id` (for fetching user notifications)
   - INDEX on `read_status` (for filtering unread)

## Data Integrity Rules

1. **Users cannot be deleted if they own leads or created activities**
2. **Deleting a lead cascades to delete all its activities**
3. **Email addresses must be unique across users**
4. **Lead status can only be one of the predefined enum values**
5. **All foreign keys must reference existing records**
6. **Passwords are automatically hashed before storage**
