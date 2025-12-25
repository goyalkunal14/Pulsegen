# 🎬 Pulsegen - Video Upload, Processing & Streaming Platform

> A modern, full-stack web application for uploading, processing, and streaming videos with real-time content sensitivity analysis.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js Version](https://img.shields.io/badge/node-%3E%3D16.0.0-brightgreen)](https://nodejs.org)
[![React Version](https://img.shields.io/badge/react-18%2B-blue)](https://reactjs.org)
[![MongoDB](https://img.shields.io/badge/MongoDB-4.4%2B-green)](https://www.mongodb.com)

---

## ✨ Features

### 🎥 Core Functionality
- **Video Upload** - Drag & drop interface with progress tracking
- **Content Analysis** - Automatic sensitivity detection (Safe/Flagged/Review)
- **Real-Time Updates** - Live processing progress via Socket.io
- **Video Streaming** - Efficient playback with HTTP range requests
- **User Management** - Authentication with JWT and role-based access
- **Multi-Tenant** - Complete data isolation for organizations
- **Responsive Design** - Works on desktop, tablet, and mobile

### 🔐 Security & Access Control
- **JWT Authentication** - Secure token-based auth
- **RBAC** - Three roles: Viewer, Editor, Admin
- **Password Hashing** - Bcryptjs encryption
- **Data Isolation** - Organization-based segregation
- **Input Validation** - Express-validator integration

### 📊 Dashboard & Analytics
- **Real-Time Stats** - Total videos, processing, safe/flagged count
- **Storage Tracking** - Monitor usage per user
- **Processing Timeline** - Track video conversion progress
- **Admin Panel** - User management and role assignment

### 🎨 Beautiful UI
- **Modern Design** - Gradient backgrounds, smooth transitions
- **Responsive Layout** - Mobile-first approach
- **Tailwind CSS** - Utility-first styling framework
- **Interactive Components** - Cards, modals, progress bars
- **Dark Mode Ready** - Structure supports theming

---

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm
- MongoDB (local or Atlas)
- Git

### Installation (5 minutes)

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/pulsegen.git
cd pulsegen

# Backend Setup
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB URI
npm run dev

# Frontend Setup (new terminal)
cd frontend
npm install
cp .env.example .env
npm run dev
```

Visit `http://localhost:5173` and create a new account!

---

## 📚 Documentation

| Document | Purpose |
|----------|---------|
| [QUICKSTART.md](QUICKSTART.md) | 5-minute setup guide |
| [README.md](README.md) | Comprehensive overview |
| [ARCHITECTURE.md](ARCHITECTURE.md) | Technical architecture |
| [DEPLOYMENT.md](DEPLOYMENT.md) | Production deployment |
| [CONTRIBUTING.md](CONTRIBUTING.md) | Contribution guidelines |
| [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md) | Complete feature list |

---

## 🎯 Project Structure

```
pulsegen/
├── backend/              # Node.js + Express API
│   ├── src/
│   │   ├── controllers/  # Request handlers
│   │   ├── models/       # Database schemas
│   │   ├── routes/       # API endpoints
│   │   ├── middleware/   # Auth & errors
│   │   └── services/     # Business logic
│   └── package.json
│
├── frontend/             # React + Vite UI
│   ├── src/
│   │   ├── components/   # UI components
│   │   ├── pages/        # Page components
│   │   ├── services/     # API & Socket.io
│   │   └── context/      # Auth context
│   └── package.json
│
└── [Documentation & Config Files]
```

---

## 🛠️ Technology Stack

### Backend
- **Runtime**: Node.js (LTS)
- **Framework**: Express.js 4.18
- **Database**: MongoDB + Mongoose
- **Authentication**: JWT + Bcryptjs
- **Real-Time**: Socket.io 4.7
- **File Upload**: Multer
- **Security**: Helmet, CORS

### Frontend
- **Build Tool**: Vite 5.0
- **Framework**: React 18
- **Styling**: Tailwind CSS 3.3
- **HTTP**: Axios 1.5
- **Real-Time**: Socket.io Client
- **Routing**: React Router 6
- **UI Icons**: React Icons

---

## 📡 API Endpoints

### Authentication
```
POST   /api/auth/register      # Create account
POST   /api/auth/login         # Login user
GET    /api/auth/me            # Get current user
POST   /api/auth/logout        # Logout
```

### Videos
```
POST   /api/videos/upload      # Upload video
GET    /api/videos             # Get all videos (with filters)
GET    /api/videos/:id         # Get video details
PUT    /api/videos/:id         # Update metadata
DELETE /api/videos/:id         # Delete video
GET    /api/videos/:id/stream  # Stream video (range support)
```

### Dashboard
```
GET    /api/dashboard/stats    # Get statistics
GET    /api/dashboard/users    # Get all users (admin)
PUT    /api/dashboard/users/:userId/role  # Update role (admin)
```

---

## 🔑 Environment Variables

### Backend
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/pulsegen
JWT_SECRET=your_super_secret_key_here
JWT_EXPIRY=7d
NODE_ENV=development
```

### Frontend
```env
VITE_API_URL=http://localhost:5000
VITE_WS_URL=ws://localhost:5000
```

---

## 🐳 Docker Support

### Run with Docker Compose
```bash
docker-compose up -d
```

Services start on:
- Frontend: http://localhost:5173
- Backend: http://localhost:5000
- MongoDB: localhost:27017

---

## 📝 Features Checklist

- [x] User Authentication (JWT)
- [x] Video Upload with Progress
- [x] Content Sensitivity Analysis
- [x] Real-Time Socket.io Updates
- [x] Video Streaming (Range Requests)
- [x] Role-Based Access Control
- [x] Multi-Tenant Architecture
- [x] Responsive Design
- [x] Admin Dashboard
- [x] Database Schema
- [x] Error Handling
- [x] API Documentation
- [x] Docker Configuration
- [x] GitHub Actions CI/CD
- [x] Comprehensive Documentation

---

## 🔄 Development Workflow

### Start Development
```bash
npm run dev  # From root directory
```

### Build for Production
```bash
npm run build  # Creates optimized builds
```

### Run Tests
```bash
npm test  # Backend and frontend tests
```

### Lint Code
```bash
npm run lint  # Check code quality
```

---

## 🌐 Real-Time Features

### Socket.io Events

**Server → Client:**
- `video:uploaded` - New video uploaded
- `video:deleted` - Video deleted
- `processing:start` - Processing started
- `processing:progress` - Progress update
- `processing:complete` - Finished
- `processing:error` - Error occurred

---

## 🚀 Deployment

### Deploy Frontend
- **Vercel**: Connect GitHub repo, auto-deploy
- **Netlify**: Drag & drop `dist/` folder
- **GitHub Pages**: Use with subdomain

### Deploy Backend
- **Heroku**: See DEPLOYMENT.md
- **Railway**: GitHub integration ready
- **AWS**: EC2 with Docker
- **Google Cloud**: App Engine

---

## 📦 Project Size

| Component | Files | Size |
|-----------|-------|------|
| Backend | 10+ | ~50KB |
| Frontend | 15+ | ~80KB |
| Config | 8+ | ~30KB |
| Docs | 6+ | ~100KB |
| **Total** | **40+** | **~260KB** |

---

## 🆘 Troubleshooting

### MongoDB Connection
```bash
# Local: Start MongoDB
mongod

# Atlas: Check connection string and IP whitelist
```

### Port Already in Use
```bash
# Frontend port
npm run dev -- --port 3000

# Backend port
PORT=3001 npm run dev
```

### Clear Cache
```bash
# Remove node_modules
rm -rf node_modules
npm install
```

---

## 🤝 Contributing

We welcome contributions! See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

---

## 📄 License

This project is licensed under the MIT License - see [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- Built with modern web technologies
- Inspired by professional video platforms
- Community-driven development

---

## 📞 Support

For issues, questions, or suggestions:
1. Check the documentation
2. Search existing issues
3. Open a new issue with details

---

## 🎯 Roadmap

### Coming Soon
- [ ] Video comments and discussions
- [ ] User ratings and reviews
- [ ] Playlist functionality
- [ ] Video sharing settings
- [ ] Advanced analytics
- [ ] Email notifications
- [ ] Mobile app (React Native)
- [ ] CDN integration
- [ ] Video compression
- [ ] Thumbnail generation

---

## 👨‍💻 Author

**Kunal Goyal**
- Portfolio: [Your Website]
- GitHub: [@YourUsername](https://github.com/YOUR_USERNAME)
- Email: your@email.com

---

## ⭐ Show Your Support

If you find this project helpful, please consider:
- Giving it a star ⭐
- Sharing with others
- Contributing improvements
- Providing feedback

---

## 📊 Project Statistics

- **Lines of Code**: 5,000+
- **Components**: 5+ Reusable
- **Pages**: 7 Complete
- **API Routes**: 12 Endpoints
- **Database Collections**: 3
- **Total Files**: 40+
- **Documentation**: 6 Guides

---

**Made with ❤️ by Kunal Goyal**

*Last Updated: December 25, 2025*
