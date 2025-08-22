import axios from 'axios';
import { STORAGE_KEYS } from '../constants/storageKeys.js';
import { ROUTES } from '../constants/routes.js';

const baseURL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

export const client = axios.create({
  baseURL,
});

client.interceptors.request.use((config) => {
  const token = localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);
  if (token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

client.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error?.response?.status === 401) {
      try {
        localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN);
      } catch {}
      if (window.location.pathname !== ROUTES.LOGIN) {
        window.location.assign(ROUTES.LOGIN);
      }
    }
    return Promise.reject(error);
  }
);

export default client;
