import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Handle response errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  register: (data) => api.post('/api/auth/register', data),
  login: (data) => api.post('/api/auth/login', data),
  getCurrentUser: () => api.get('/api/auth/me'),
  logout: () => api.post('/api/auth/logout')
};

export const videoAPI = {
  uploadVideo: (formData) => api.post('/api/videos/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  }),
  getVideos: (filters) => api.get('/api/videos', { params: filters }),
  getVideoById: (id) => api.get(`/api/videos/${id}`),
  updateVideo: (id, data) => api.put(`/api/videos/${id}`, data),
  deleteVideo: (id) => api.delete(`/api/videos/${id}`),
  streamVideo: (id) => `${API_URL}/api/videos/${id}/stream`
};

export const dashboardAPI = {
  getStats: () => api.get('/api/dashboard/stats'),
  getUsers: () => api.get('/api/dashboard/users'),
  updateUserRole: (userId, role) => api.put(`/api/dashboard/users/${userId}/role`, { role })
};

export default api;
