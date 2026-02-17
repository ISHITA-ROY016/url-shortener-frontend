import axios from 'axios';

const API_BASE_URL = import.meta?.env?.VITE_API_BASE_URL || 'http://localhost:8080';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth APIs
export const authAPI = {
  signup: (email, password) =>
    api.post('/auth/signup', { email, password }),

  login: (email, password) =>
    api.post('/auth/login', { email, password }),
};

// URL APIs
export const urlAPI = {
  shortenUrl: (originalUrl, expiry = null) =>
    api.post('/shorten', { originalUrl, expiry }),

  getMyUrls: () =>
    api.get('/my-urls'),

  getAnalytics: (shortCode) =>
    api.get(`/analytics/${shortCode}`),

  getTimeSeries: (shortCode, interval) =>
    api.get(`/analytics/${shortCode}/timeseries`, {
      params: { interval }
    }),

  deleteUrl: (shortCode) =>
    api.delete(`/urls/${shortCode}`)
};

export default api;
