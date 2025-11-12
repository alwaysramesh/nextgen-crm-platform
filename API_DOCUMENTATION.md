# API Documentation

Base URL: `http://localhost:5000/api/v1`

## Authentication

All protected routes require JWT token in Authorization header:
```
Authorization: Bearer <token>
```

### POST /auth/register
Register a new user

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "Sales Executive"
}
```

**Response:**
```json
{
  "success": true,
  "token": "jwt_token_here",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "role": "Sales Executive"
  }
}
```

### POST /auth/login
Login user

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:** Same as register

### GET /auth/me
Get current user (Protected)

**Response:**
```json
{
  "success": true,
  "user": {
    "user_id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "role": "Sales Executive"
  }
}
```

## Leads

### GET /leads
Get all leads (Protected, Paginated)

**Query Parameters:**
- `page` (default: 1)
- `limit` (default: 10)
- `status` (optional): Filter by status
- `search` (optional): Search by name, company, or email

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "lead_id": 1,
      "name": "Jane Smith",
      "company": "Tech Corp",
      "email": "jane@techcorp.com",
      "phone": "+1234567890",
      "status": "New",
      "lead_source": "Website",
      "owner": {
        "user_id": 1,
        "name": "John Doe"
      }
    }
  ],
  "pagination": {
    "total": 50,
    "page": 1,
    "pages": 5
  }
}
```

### POST /leads
Create new lead (Protected)

**Request Body:**
```json
{
  "name": "Jane Smith",
  "company": "Tech Corp",
  "email": "jane@techcorp.com",
  "phone": "+1234567890",
  "lead_source": "Website",
  "owner_id": 1
}
```

### GET /leads/:id
Get lead details (Protected)

**Response:**
```json
{
  "success": true,
  "data": {
    "lead_id": 1,
    "name": "Jane Smith",
    "company": "Tech Corp",
    "email": "jane@techcorp.com",
    "status": "Contacted",
    "owner": {
      "user_id": 1,
      "name": "John Doe"
    },
    "activities": [
      {
        "activity_id": 1,
        "type": "Call",
        "description": "Initial contact call",
        "creator": {
          "name": "John Doe"
        },
        "createdAt": "2024-01-15T10:30:00Z"
      }
    ]
  }
}
```

### PUT /leads/:id
Update lead (Protected)

**Request Body:**
```json
{
  "status": "Qualified",
  "company": "Tech Corp Inc"
}
```

### DELETE /leads/:id
Delete lead (Admin only)

## Activities

### GET /activities/leads/:lead_id/activities
Get all activities for a lead (Protected)

### POST /activities/leads/:lead_id/activities
Add activity to lead (Protected)

**Request Body:**
```json
{
  "type": "Call",
  "description": "Follow-up call scheduled"
}
```

**Activity Types:**
- Note
- Call
- Meeting
- Follow-up
- Status Change

## Notifications

### GET /notifications
Get user notifications (Protected)

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "notification_id": 1,
      "message": "New lead assigned: Jane Smith",
      "read_status": false,
      "type": "lead_assignment",
      "createdAt": "2024-01-15T10:30:00Z"
    }
  ]
}
```

### PUT /notifications/:id/read
Mark notification as read (Protected)

## Analytics

### GET /analytics/summary
Get dashboard analytics (Protected)

**Response:**
```json
{
  "success": true,
  "data": {
    "leadsByStatus": [
      { "status": "New", "count": 15 },
      { "status": "Contacted", "count": 10 },
      { "status": "Qualified", "count": 8 },
      { "status": "Closed", "count": 5 },
      { "status": "Lost", "count": 2 }
    ],
    "totalLeads": 40,
    "conversionRate": "12.50",
    "recentActivities": [...],
    "teamPerformance": [
      {
        "owner_id": 1,
        "total_leads": 20,
        "closed_leads": 3,
        "owner": { "name": "John Doe" }
      }
    ]
  }
}
```

## Error Responses

All endpoints may return error responses:

```json
{
  "error": "Error message here"
}
```

Common HTTP Status Codes:
- 200: Success
- 201: Created
- 400: Bad Request
- 401: Unauthorized
- 403: Forbidden
- 404: Not Found
- 500: Server Error

## Real-time Events (Socket.io)

Connect to: `http://localhost:5000`

**Events:**
- `notification`: New notification received
- `activity`: New activity added to lead

**Client Usage:**
```javascript
socket.emit('join', userId);
socket.on('notification', (data) => {
  console.log('New notification:', data);
});
```
