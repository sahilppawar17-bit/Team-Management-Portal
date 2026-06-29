import axios from 'axios';
import { store } from '../redux/store';
import { logout } from '../redux/slices/authSlice';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  timeout: 15000,
});

// Request Interceptor: Attach token if available
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('smart_task_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor: Catch auth errors and trigger logouts
API.interceptors.response.use(
  (response) => response,
  (error) => {
    const { response } = error;
    if (response && response.status === 401) {
      // Token expired or invalid
      store.dispatch(logout());
    }
    const errMsg = response?.data?.message || 'Something went wrong. Please try again.';
    return Promise.reject(errMsg);
  }
);

export default API;
