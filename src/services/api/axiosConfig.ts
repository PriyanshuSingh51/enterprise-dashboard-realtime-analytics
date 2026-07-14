import axios from 'axios';
import { store } from '@app/store';

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'https://api.example.com',
  timeout: 10000
});

apiClient.interceptors.request.use((config) => {
  const token = store.getState().auth.token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // token expired / unauthorized - could dispatch logout here
      console.warn('Unauthorized request - consider redirecting to login');
    }
    return Promise.reject(error);
  }
);
