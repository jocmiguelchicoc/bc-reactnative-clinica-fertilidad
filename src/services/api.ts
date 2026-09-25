// ============================================
// API INSTANCE — Instancia Axios con interceptores de autenticación
// Soporte para Bearer Token automático y Auto-Refresh en error 401
// ============================================
import axios, { type InternalAxiosRequestConfig } from 'axios';
import { getAccessToken, getRefreshToken, saveTokens, clearTokens } from './tokenService';

export const api = axios.create({
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// ─────────────────────────────────────────────
// REQUEST interceptor: inyectar access token
// ─────────────────────────────────────────────
api.interceptors.request.use(async (config: InternalAxiosRequestConfig) => {
  const token = await getAccessToken();
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ─────────────────────────────────────────────
// RESPONSE interceptor: manejar 401 → refresh → retry
// ─────────────────────────────────────────────
interface RetryQueueRequest extends InternalAxiosRequestConfig {
  _retry?: boolean;
}

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config as RetryQueueRequest | undefined;

    // Detectar respuesta 401 Unauthorized sin haber reintentado aún
    if (error.response?.status === 401 && originalRequest && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = await getRefreshToken();
        if (!refreshToken) {
          await clearTokens();
          return Promise.reject(error);
        }

        // Importación dinámica para prevenir dependencias circulares entre api y authService
        const { refreshTokens } = await import('./authService');
        const newResponse = await refreshTokens(refreshToken);

        // Guardar nuevos tokens en SecureStore
        await saveTokens({
          accessToken: newResponse.accessToken,
          refreshToken: newResponse.refreshToken,
        });

        // Actualizar header de la petición original y reintentar
        if (originalRequest.headers) {
          originalRequest.headers.Authorization = `Bearer ${newResponse.accessToken}`;
        }
        return api(originalRequest);
      } catch (refreshError) {
        // Si el refresh token también expiró o falló, limpiar tokens
        await clearTokens();
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export { getAccessToken, getRefreshToken, saveTokens, clearTokens };
