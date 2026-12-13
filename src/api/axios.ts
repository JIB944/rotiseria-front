import axios from 'axios';
import { borrarSesion, leerSesion } from '../utils/sesion';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

api.interceptors.request.use((config) => {
  const sesion = leerSesion();
  if (sesion?.token) {
    config.headers.Authorization = `Bearer ${sesion.token}`;
  }
  return config;
});

api.interceptors.response.use(
  (respuesta) => respuesta,
  (error) => {
    const esLogin = axios.isAxiosError(error) && error.config?.url?.includes('/auth/login');
    if (axios.isAxiosError(error) && error.response?.status === 401 && !esLogin) {
      borrarSesion();
      window.location.assign('/login');
    }
    return Promise.reject(error);
  },
);