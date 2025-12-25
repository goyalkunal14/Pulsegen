# Pulsegen Frontend

Modern React frontend for Pulsegen video platform built with Vite and Tailwind CSS.

## Installation

```bash
npm install
```

## Environment Setup

Create a `.env` file:

```bash
cp .env.example .env
```

Configure:
```env
VITE_API_URL=http://localhost:5000
VITE_WS_URL=ws://localhost:5000
```

## Development

```bash
npm run dev
```

Visit `http://localhost:5173`

Quick run (from project root)

```bash
# Install dependencies for both backend and frontend
npm install

# Start both servers
npm run dev
```

## Build

```bash
npm run build
```

## Features

- Modern responsive UI with Tailwind CSS
- Real-time updates with Socket.io
- Video upload with progress tracking
- Video library with filtering
- Content sensitivity analysis display
- Role-based access control
- User dashboard with statistics
- Admin user management

## Components

- **Header** - Navigation and user profile
- **Sidebar** - Menu navigation
- **Card** - Statistics display
- **UploadArea** - Drag & drop file upload
- **VideoCard** - Video grid display

## Pages

- **Login** - User authentication
- **Register** - New user registration
- **Dashboard** - Statistics and overview
- **Upload** - Video upload interface
- **Videos** - Video library with filters
- **Settings** - User preferences
- **Users** - Admin user management (admin only)
