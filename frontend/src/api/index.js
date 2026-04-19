import axios from 'axios';

const API_BASE_URL = 'http://localhost:5001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Add a request interceptor to include the JWT token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const auth = {
  login: (credentials) => api.post('/login', credentials),
  register: (data) => api.post('/register', data),
};

export const workspaces = {
  getAll: () => api.get('/workspaces'),
  create: (data) => api.post('/workspaces', data),
};

export const tasks = {
  getByWorkspace: (wsId) => api.get(`/workspaces/${wsId}/tasks`),
  create: (wsId, data) => api.post(`/workspaces/${wsId}/tasks`, data),
};

export default api;
