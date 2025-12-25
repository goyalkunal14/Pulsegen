# Architecture Overview

## System Design

```
┌─────────────────┐
│   Browser       │
│   (React)       │
└────────┬────────┘
         │ HTTP/WebSocket
         ↓
┌─────────────────┐
│  Frontend       │
│  Vite + React   │
│  Tailwind CSS   │
└────────┬────────┘
         │ HTTP API
         ↓
┌──────────────────────────────────────┐
│         Backend (Express)            │
├──────────────────────────────────────┤
│  Authentication & Authorization      │
│  Video Upload & Storage Management   │
│  Content Sensitivity Analysis        │
│  Streaming with Range Requests       │
│  Real-Time Events (Socket.io)        │
└────────┬─────────────────────────────┘
         │
    ┌────┴─────┬────────┬─────────┐
    ↓          ↓        ↓         ↓
┌────────┐ ┌───────┐ ┌────────┐ ┌────────┐
│MongoDB │ │ File  │ │ Socket.│ │ MLodel │
│Database│ │ Store │ │   io   │ │ Server │
└────────┘ └───────┘ └────────┘ └────────┘
```

## Technology Stack

### Frontend
- **Build Tool**: Vite (fast development)
- **UI Framework**: React 18
- **Styling**: Tailwind CSS + CSS Modules
- **HTTP Client**: Axios
- **Real-Time**: Socket.io Client
- **Icons**: React Icons
- **Notifications**: React Toastify
- **Routing**: React Router v6

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB + Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **File Upload**: Multer
- **Real-Time**: Socket.io
- **Security**: Bcryptjs, Helmet, CORS
- **Logging**: Morgan

### Infrastructure
- **Containerization**: Docker
- **Orchestration**: Docker Compose
- **CI/CD**: GitHub Actions
- **Hosting Options**: Heroku, Vercel, Railway, AWS, GCP

## Database Schema

### User Collection
```javascript
{
  _id: ObjectId,
  username: String (unique),
  email: String (unique),
  password: String (hashed),
  role: 'viewer' | 'editor' | 'admin',
  organization: String,
  isActive: Boolean,
  profilePicture: String,
  lastLogin: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### Video Collection
```javascript
{
  _id: ObjectId,
  title: String,
  description: String,
  originalFilename: String,
  storedFilename: String,
  fileSize: Number,
  duration: Number,
  mimeType: String,
  uploadedBy: ObjectId (ref: User),
  organization: String,
  status: 'uploading' | 'processing' | 'completed' | 'failed',
  sensitivityAnalysis: {
    status: String,
    result: 'safe' | 'flagged' | 'review_required',
    confidence: Number,
    details: Object,
    analyzedAt: Date
  },
  processingProgress: {
    percentage: Number,
    currentStep: String,
    estimatedTimeRemaining: Number
  },
  tags: [String],
  category: String,
  isPublic: Boolean,
  viewCount: Number,
  sharedWith: [{userId, role}],
  createdAt: Date,
  updatedAt: Date
}
```

## API Response Format

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": {}
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error description",
  "errors": []
}
```

## Authentication Flow

```
┌─────────────────┐
│   User Login    │
└────────┬────────┘
         │
         ↓
┌──────────────────────┐
│ Verify Credentials   │
│ (Compare Password)   │
└────────┬─────────────┘
         │
         ↓
┌──────────────────────┐
│  Generate JWT Token  │
│  (7 days expiry)     │
└────────┬─────────────┘
         │
         ↓
┌──────────────────────┐
│ Return Token & User  │
│ Store in LocalStorage│
└────────┬─────────────┘
         │
         ↓
┌──────────────────────────────────┐
│ Add Token to API Request Headers │
│ Authorization: Bearer <token>    │
└──────────────────────────────────┘
```

## Real-Time Events (Socket.io)

### Server → Client
- `video:uploaded` - New video uploaded
- `video:deleted` - Video deleted
- `processing:start` - Processing started
- `processing:progress` - Progress update
- `processing:complete` - Processing finished
- `processing:error` - Processing error

### Client → Server
- `join-room` - Join user-specific room
- `leave-room` - Leave room
- `disconnect` - Connection closed

## Video Processing Pipeline

```
1. Upload
   ├─ Validate file
   ├─ Store file
   └─ Create DB entry

2. Processing
   ├─ Extract metadata
   ├─ Generate thumbnail
   └─ Update status

3. Analysis
   ├─ Run sensitivity detection
   ├─ Generate confidence score
   └─ Classification

4. Completion
   ├─ Update DB with results
   ├─ Emit Socket events
   └─ Ready for streaming
```

## Security Measures

- **Authentication**: JWT tokens with expiry
- **Authorization**: Role-based access control (RBAC)
- **Hashing**: Bcryptjs for passwords
- **Headers**: Helmet for security headers
- **CORS**: Configured for frontend origin
- **Validation**: Request validation with express-validator
- **Multi-Tenancy**: Data isolation by organization

## Performance Optimizations

- **Compression**: gzip compression on responses
- **Streaming**: HTTP range requests for video playback
- **Caching**: Response caching headers
- **Pagination**: Limited results per request
- **Indexing**: Database indexes on frequently queried fields
- **CDN Ready**: Support for external storage services

## Scaling Considerations

### Horizontal Scaling
- Multiple backend instances with load balancer
- MongoDB replica sets for high availability
- Redis for caching and session management

### Vertical Scaling
- Increase server resources
- Database optimization
- Query optimization

### External Services
- AWS S3 for video storage
- CloudFront for CDN
- ElasticSearch for video search
- Queue system for processing

## Error Handling

- Try-catch blocks in async functions
- Centralized error handler middleware
- User-friendly error messages
- Detailed logs for debugging
- Error tracking (Sentry integration ready)

## Monitoring & Logging

- Morgan for HTTP request logging
- Console logs for debugging
- Error tracking middleware
- Performance monitoring ready
- Health check endpoint

---

For more details, see individual component documentation.
