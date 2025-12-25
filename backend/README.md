# Pulsegen Backend

Backend API for Pulsegen - Video Upload, Processing & Streaming Platform

## Installation

```bash
npm install
```

## Environment Setup

Create a `.env` file based on `.env.example`:

```bash
cp .env.example .env
```

## Development

```bash
npm run dev
```

## Production

```bash
npm start
```

Quick run (from project root)

```bash
# Install dependencies for both backend and frontend
npm install

# Start both servers
npm run dev
```

## Testing

```bash
npm test
```

## API Endpoints

### Authentication
- POST `/api/auth/register` - Register new user
- POST `/api/auth/login` - Login user
- GET `/api/auth/me` - Get current user
- POST `/api/auth/logout` - Logout user

### Videos
- POST `/api/videos/upload` - Upload new video
- GET `/api/videos` - Get user's videos
- GET `/api/videos/:id` - Get video details
- PUT `/api/videos/:id` - Update video metadata
- DELETE `/api/videos/:id` - Delete video
- GET `/api/videos/:id/stream` - Stream video

### Dashboard
- GET `/api/dashboard/stats` - Get dashboard statistics
- GET `/api/dashboard/users` - Get all users (admin)
- PUT `/api/dashboard/users/:userId/role` - Update user role (admin)
