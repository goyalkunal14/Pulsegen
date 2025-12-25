# 🚀 Pulsegen - Quick Start Guide

A complete full-stack video upload, processing, and streaming application with an attractive UI and GitHub-ready structure.

## 📋 What's Included

### ✅ Complete Features
- **User Authentication** - Secure login/register with JWT
- **Video Upload** - Drag & drop interface with progress tracking
- **Content Analysis** - Automatic sensitivity detection (safe/flagged/review)
- **Video Streaming** - HTTP range request support for efficient playback
- **Real-Time Updates** - Socket.io integration for live progress
- **Multi-Tenant** - Complete user isolation and data segregation
- **Role-Based Access** - Viewer, Editor, Admin roles with permissions
- **Video Library** - Advanced filtering and search capabilities
- **Admin Dashboard** - User management and statistics
- **Responsive Design** - Works on desktop, tablet, and mobile

### 📁 Project Structure
```
pulsegen/
├── backend/              # Node.js + Express API
│   ├── src/
│   │   ├── controllers/  # Request handlers
│   │   ├── models/       # MongoDB schemas
│   │   ├── routes/       # API endpoints
│   │   ├── middleware/   # Auth, error handling
│   │   ├── services/     # Business logic
│   │   └── config/       # Database & multer config
│   ├── uploads/          # Video storage
│   └── package.json
│
├── frontend/             # React + Vite
│   ├── src/
│   │   ├── components/   # Reusable UI components
│   │   ├── pages/        # Page components
│   │   ├── services/     # API & Socket.io clients
│   │   ├── context/      # React context (auth)
│   │   └── styles/       # Global styles
│   ├── index.html
│   └── package.json
│
├── .github/
│   └── workflows/        # CI/CD pipeline
├── docker-compose.yml    # Docker configuration
├── LICENSE              # MIT License
├── README.md            # Main documentation
├── CONTRIBUTING.md      # Contribution guidelines
└── DEPLOYMENT.md        # Deployment instructions
```

## 🏃 Quick Start (5 minutes)

### Prerequisites
- Node.js 16+ and npm
- MongoDB (local or Atlas)
- Git

### Step 1: Clone & Navigate
```bash
cd pulsegen
```

### Step 2: Backend Setup
```bash
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your MongoDB URI
# MONGODB_URI=mongodb://localhost:27017/pulsegen

# Start backend
npm run dev
```

Backend will run on `http://localhost:5000`

### Step 3: Frontend Setup (new terminal)
```bash
cd frontend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Start frontend
npm run dev
```

Frontend will run on `http://localhost:5173`

### Step 4: Access the Application
Visit `http://localhost:5173` and create a new account to get started!

## 🔐 Test Credentials

After registration, use any email/password combination to test:
- **Email**: test@example.com
- **Password**: Password123

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Create account
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `POST /api/auth/logout` - Logout

### Videos
- `POST /api/videos/upload` - Upload video
- `GET /api/videos` - Get all videos
- `GET /api/videos/:id` - Get video details
- `PUT /api/videos/:id` - Update metadata
- `DELETE /api/videos/:id` - Delete video
- `GET /api/videos/:id/stream` - Stream video

### Dashboard
- `GET /api/dashboard/stats` - Get statistics
- `GET /api/dashboard/users` - Get all users (admin)
- `PUT /api/dashboard/users/:userId/role` - Update user role (admin)

## 🎨 UI Features

### Pages
- **Login/Register** - Beautiful gradient authentication screens
- **Dashboard** - Real-time statistics and quick actions
- **Upload** - Drag & drop video upload with progress
- **Video Library** - Grid view with filters and search
- **Settings** - User preferences (extensible)
- **User Management** - Admin panel for role assignment

### Components
- Header with user profile
- Responsive sidebar navigation
- Stat cards with trends
- Video cards with status indicators
- Sensitivity badges (Safe/Flagged)
- Upload area with drag & drop
- Filter and search controls

## 🔧 Environment Variables

### Backend (.env)
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/pulsegen
JWT_SECRET=your_super_secret_key
JWT_EXPIRY=7d
NODE_ENV=development
MULTER_UPLOAD_PATH=./uploads
MAX_FILE_SIZE=5368709120
ALLOWED_VIDEO_TYPES=mp4,avi,mov,mkv
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:5000
VITE_WS_URL=ws://localhost:5000
VITE_APP_NAME=Pulsegen
```

## 🐳 Docker Support

### Run with Docker Compose
```bash
docker-compose up -d
```

This starts:
- MongoDB on port 27017
- Backend on port 5000
- Frontend on port 5173

## 📦 Build & Deploy

### Build Frontend
```bash
cd frontend
npm run build
# Creates dist/ folder for deployment
```

### Deploy to GitHub Pages / Vercel / Netlify
1. Push code to GitHub
2. Connect repository to Vercel/Netlify
3. Set environment variables
4. Deploy automatically on push

### Deploy Backend
- **Heroku**: See DEPLOYMENT.md
- **Railway**: Automatic deployment from GitHub
- **AWS/GCP**: Use Docker images

## 🧪 Testing

### Backend Tests
```bash
cd backend
npm test
```

### Frontend Tests
```bash
cd frontend
npm test
```

## 📖 Documentation

- [README.md](README.md) - Comprehensive project overview
- [DEPLOYMENT.md](DEPLOYMENT.md) - Deployment instructions
- [CONTRIBUTING.md](CONTRIBUTING.md) - Contribution guidelines
- Backend [README.md](backend/README.md) - Backend setup
- Frontend [README.md](frontend/README.md) - Frontend setup

## 🚀 GitHub Upload Instructions

### Initial Setup
```bash
# Initialize git (if not already done)
git init
git add .
git commit -m "Initial commit: Pulsegen full-stack application"

# Add remote repository
git remote add origin https://github.com/YOUR_USERNAME/pulsegen.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### After First Push
```bash
# Make changes and push
git add .
git commit -m "Description of changes"
git push origin main
```

## 📊 Project Features Summary

| Feature | Status | Details |
|---------|--------|---------|
| User Authentication | ✅ | JWT-based with secure passwords |
| Video Upload | ✅ | Multipart form data with progress |
| Content Analysis | ✅ | Sensitivity detection pipeline |
| Video Streaming | ✅ | HTTP range requests support |
| Real-Time Updates | ✅ | Socket.io events |
| Multi-Tenant | ✅ | Complete data isolation |
| RBAC | ✅ | Viewer, Editor, Admin roles |
| Responsive UI | ✅ | Mobile-first design |
| Dark Mode | 🔄 | Ready to implement |
| Video Compression | 🔄 | Integration ready |
| CDN Support | 🔄 | S3/GCS ready |

## 🆘 Troubleshooting

### Backend won't start
```bash
# Check MongoDB connection
# Verify MONGODB_URI in .env
# Check if port 5000 is available
```

### Frontend won't connect to backend
```bash
# Check VITE_API_URL matches backend URL
# Ensure backend is running
# Check CORS configuration
```

### Database connection issues
```bash
# MongoDB local: mongod should be running
# MongoDB Atlas: Check connection string and IP whitelist
```

## 📞 Support

For issues or questions:
1. Check existing documentation
2. Review code comments
3. Open an issue on GitHub
4. Check CI/CD logs for errors

## 📝 License

MIT License - See [LICENSE](LICENSE) file

## 🎯 Next Steps

1. **Customize**: Modify colors, fonts, and branding
2. **Extend**: Add more features based on needs
3. **Deploy**: Use Docker or cloud platforms
4. **Scale**: Implement caching and CDN
5. **Monitor**: Set up error tracking and analytics

## 🙏 Credits

Built with:
- **Backend**: Node.js, Express, MongoDB, Socket.io
- **Frontend**: React, Vite, Tailwind CSS
- **Authentication**: JWT
- **File Upload**: Multer

---

**Happy coding! 🎉**

For the latest updates, visit: https://github.com/YOUR_USERNAME/pulsegen
