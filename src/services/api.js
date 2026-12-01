import axios from 'axios';
import { store } from '../redux/store';

// URL dynamique : VITE_API_URL en production (Render), localhost en dev
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});

// Intercepteur : injecte Authorization: Bearer <token> avant chaque requête
api.interceptors.request.use((config) => {
  const token = store.getState().auth.token || localStorage.getItem('token');

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default api;
