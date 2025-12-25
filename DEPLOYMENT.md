# Deployment Guide

## Prerequisites

- Node.js 16+ and npm
- MongoDB (local or Atlas)
- FFmpeg installed
- Git

## Local Development

See individual README.md files in `/backend` and `/frontend` directories.

## Non-Docker Deployment

This repository has been configured to run locally and on hosting platforms without Docker. Use the following instructions to run and deploy the application.

### Local Development (recommended)

1. Install dependencies at project root (uses npm workspaces to install frontend and backend):

```bash
npm install
```

2. Create `.env` files from `.env.example` in both `backend` and `frontend` and fill in required values (MongoDB URI, JWT secret, etc.).

3. Run both servers concurrently from the project root:

```bash
npm run dev
```

This starts the backend on `http://localhost:5000` and the frontend on `http://localhost:5173`.

### Production Deployment (no Docker)

- **Backend**: Deploy the `backend` folder to a Node.js hosting provider (Heroku, Railway, Render, DigitalOcean App Platform, etc.). Ensure you set environment variables (`MONGODB_URI`, `JWT_SECRET`, `NODE_ENV=production`). Build steps are usually not needed for the Node.js server beyond `npm install`.

- **Frontend**: Build the frontend and deploy the `dist`/build output to a static hosting provider (Vercel, Netlify, S3 + CloudFront):

```bash
cd frontend
npm install
npm run build
```

Then upload the `dist` folder output to your hosting platform.

### Notes

- For production, use a managed MongoDB (Atlas) and a secure `JWT_SECRET`.
- For scaling and storage, integrate S3/Google Cloud Storage for videos and a CDN for streaming.
- If you later want Docker, the previous Dockerfiles were removed per your request but can be re-added.

## Environment Variables

### Backend (.env)
```env
PORT=5000
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/pulsegen
JWT_SECRET=your_super_secret_key
NODE_ENV=production
```

### Frontend (.env)
```env
VITE_API_URL=https://your-backend-url.com
VITE_WS_URL=wss://your-backend-url.com
```

## Production Checklist

- [ ] Change JWT_SECRET to a strong random string
- [ ] Use MongoDB Atlas for production database
- [ ] Enable HTTPS/SSL
- [ ] Set NODE_ENV to production
- [ ] Configure CORS for frontend URL
- [ ] Set up proper logging
- [ ] Enable database backups
- [ ] Configure CDN for video storage
- [ ] Set up monitoring and alerts

## Scaling Considerations

- Use cloud storage (AWS S3, GCS) for videos
- Implement caching layer (Redis)
- Use CDN for content delivery
- Scale horizontally with load balancer
- Monitor database performance
- Implement rate limiting
