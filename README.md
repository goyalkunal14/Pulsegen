# Pulsegen - Video Upload, Processing & Streaming Platform

A comprehensive full-stack application for video upload, content sensitivity analysis, and seamless video streaming with real-time progress tracking.

## 🎯 Features

### Core Functionality
- **Complete Video Management**: Upload, store, and manage videos securely
- **Content Analysis**: Automated video sensitivity detection and classification (safe/flagged)
- **Real-Time Updates**: Live progress tracking during video processing
- **Streaming Service**: HTTP range request support for efficient video playback
- **Multi-Tenant Architecture**: Complete user isolation and data segregation
- **Role-Based Access Control**: Viewer, Editor, and Admin roles with appropriate permissions

### Advanced Features
- **Responsive Design**: Cross-platform compatibility with intuitive UI
- **Video Processing Pipeline**: Validation, storage management, sensitivity analysis, status updates, and streaming preparation
- **Secure Authentication**: JWT-based authentication system
- **Advanced Filtering**: Filter videos by status, upload date, file size, and duration
- **Video Compression**: Automatic optimization for different quality levels
- **Caching Strategy**: Efficient caching for frequently accessed content

## 🛠️ Tech Stack

### Backend
- **Runtime**: Node.js (LTS)
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Real-Time**: Socket.io
- **Authentication**: JWT
- **File Upload**: Multer
- **Video Processing**: FFmpeg integration

### Frontend
- **Build Tool**: Vite
- **Framework**: React 18+
- **State Management**: Context API / Redux
- **Styling**: Tailwind CSS + CSS Modules
- **HTTP Client**: Axios
- **Real-Time**: Socket.io client
- **UI Components**: Custom responsive components

## 📦 Project Structure

```
pulsegen/
├── backend/
│   ├── src/
│   │   ├── controllers/        # Request handlers
│   │   ├── models/            # MongoDB schemas
│   │   ├── routes/            # API endpoints
│   │   ├── middleware/        # Custom middleware
│   │   ├── services/          # Business logic
│   │   ├── config/            # Configuration files
│   │   └── app.js             # Express app setup
│   ├── uploads/               # Video storage
│   ├── .env.example           # Environment template
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/        # React components
│   │   ├── pages/            # Page components
│   │   ├── services/         # API services
│   │   ├── context/          # Context providers
│   │   ├── styles/           # Global & module styles
│   │   ├── App.jsx           # Main component
│   │   └── main.jsx          # Entry point
│   ├── public/               # Static assets
│   ├── .env.example          # Environment template
│   └── package.json
│
├── .github/
│   └── workflows/            # CI/CD workflows
├── .gitignore
├── LICENSE
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ and npm/yarn
- MongoDB (local or Atlas)
- FFmpeg (for video processing)

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

4. Configure environment variables:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/pulsegen
JWT_SECRET=your_jwt_secret_key
NODE_ENV=development
```

5. Start the backend:
```bash
npm run dev
```

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```bash
cp .env.example .env
```

4. Configure environment variables:
```env
VITE_API_URL=http://localhost:5000
VITE_WS_URL=ws://localhost:5000
```

5. Start the development server:
```bash
npm run dev
```

Visit `http://localhost:5173` in your browser.

Quick start (single command)

 - Windows (PowerShell):

```powershell
powershell -ExecutionPolicy Bypass -File .\run-local.ps1
```

 - Unix / macOS:

```bash
./run-local.sh
```

Or manually:

```bash
# Install dependencies (root uses npm workspaces - installs backend + frontend)
npm install

# Start both servers (runs frontend & backend concurrently)
npm run dev
```

## 📚 API Documentation

### Authentication
- **POST** `/api/auth/register` - User registration
- **POST** `/api/auth/login` - User login
- **POST** `/api/auth/logout` - User logout
- **GET** `/api/auth/me` - Get current user

### Videos
- **POST** `/api/videos/upload` - Upload video
- **GET** `/api/videos` - Get all videos (with filters)
- **GET** `/api/videos/:id` - Get video details
- **PUT** `/api/videos/:id` - Update video metadata
- **DELETE** `/api/videos/:id` - Delete video
- **GET** `/api/videos/:id/stream` - Stream video with range support

### Processing
- **GET** `/api/processing/:videoId` - Get processing status
- **POST** `/api/processing/:videoId/analyze` - Trigger sensitivity analysis

### Users & Management
- **GET** `/api/users` - Get all users (Admin only)
- **PUT** `/api/users/:id/role` - Update user role (Admin only)
- **GET** `/api/dashboard/stats` - Get dashboard statistics

## 🔐 Authentication & Authorization

### User Roles
- **Viewer**: Read-only access to assigned videos
- **Editor**: Upload, edit, and manage own videos
- **Admin**: Full system access including user management

### Token-Based Authentication
All protected endpoints require JWT token in Authorization header:
```
Authorization: Bearer <token>
```

## 📊 Real-Time Features

Socket.io events for real-time updates:
- `processing:start` - Processing started
- `processing:progress` - Progress update
- `processing:complete` - Processing finished
- `processing:error` - Processing error
- `video:uploaded` - Video uploaded
- `video:deleted` - Video deleted

## 🧪 Testing

### Backend Tests
```bash
cd backend
npm run test
```

### Frontend Tests
```bash
cd frontend
npm run test
```

## 🚢 Deployment

### Heroku/Vercel
See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions.

### Docker
```bash
docker-compose up
```

## 📝 Environment Variables

### Backend (.env)
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/pulsegen
JWT_SECRET=your_secret_key
JWT_EXPIRY=7d
MULTER_UPLOAD_PATH=./uploads
MAX_FILE_SIZE=5GB
ALLOWED_VIDEO_TYPES=mp4,avi,mov,mkv
NODE_ENV=development
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:5000
VITE_WS_URL=ws://localhost:5000
VITE_APP_NAME=Pulsegen
```

## 🎨 UI/UX Features

- **Modern Dashboard**: Real-time statistics and processing progress
- **Drag & Drop Upload**: Intuitive video upload interface
- **Video Library**: Advanced filtering and search
- **Progress Tracking**: Live updates during processing
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Dark Mode Support**: Eye-friendly interface options
- **Accessibility**: WCAG compliant components

## 🔄 Video Processing Pipeline

1. **Upload Validation**: File type, size, and format verification
2. **Storage Management**: Secure file storage with naming conventions
3. **Sensitivity Analysis**: Automated content screening and classification
4. **Status Updates**: Real-time progress communication
5. **Streaming Preparation**: Video optimization for efficient playback

## 🐛 Known Issues & Limitations

- Maximum file size: 5GB
- Supported formats: MP4, AVI, MOV, MKV
- Processing time varies based on video duration and system resources

## 📞 Support & Contribution

For issues and feature requests, please create an issue on GitHub.

### Contributing
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with modern web technologies
- Inspired by professional video management platforms
- Community-driven development

---

**Made with ❤️ by Kunal Goyal**

**Last Updated**: December 2025
