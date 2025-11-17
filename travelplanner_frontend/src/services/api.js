// src/api.js
import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:8084';

const api = axios.create({
  baseURL: API_BASE,
  withCredentials: true, // backend may send HttpOnly cookie
  headers: {
    'Content-Type': 'application/json'
  }
});

// Attach JWT from localStorage (you use key: "jwt")
api.interceptors.request.use(config => {
  const token = localStorage.getItem('jwt');  // FIXED: use your key "jwt"
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Global 401/403 handler
api.interceptors.response.use(
  resp => resp,
  err => {
    if (err.response) {
      const status = err.response.status;
      if (status === 401 || status === 403) {
        // clear stored token
        localStorage.removeItem('jwt');
        localStorage.removeItem('user');

        // If you want auto-logout, uncomment:
        // window.location = '/login';
      }
    }
    return Promise.reject(err);
  }
);

export default api;
