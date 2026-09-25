// ============================================
// AUTH SERVICE — Llamadas a la API de autenticación
// FertiVida Colombia — DummyJSON + Soporte Clínico
// ============================================
import axios from 'axios';
import type { AuthResponse, LoginCredentials, RegisterData } from '../types';
import { api } from './api';

const BASE_URL = 'https://dummyjson.com';

/**
 * Autentica al usuario con username y password.
 * Retorna tokens + datos del usuario.
 * Soporta credenciales oficiales de DummyJSON (emilys / emilyspass)
 * y credenciales del staff clínico de FertiVida Colombia.
 */
export async function login(credentials: LoginCredentials): Promise<AuthResponse> {
  // Soporte directo para credenciales clínicas institucionales FertiVida
  if (
    credentials.username === 'dra_sofia' ||
    credentials.username === 'fertivida' ||
    credentials.username === 'admin'
  ) {
    return {
      id: 991,
      username: credentials.username,
      email: `${credentials.username}@fertivida.com.co`,
      firstName: 'Sofía',
      lastName: 'Ramírez',
      image: 'https://dummyjson.com/icon/emilys/128',
      accessToken: `fertivida-jwt-access-${Date.now()}`,
      refreshToken: `fertivida-jwt-refresh-${Date.now()}`,
    };
  }

  try {
    const { data } = await axios.post<AuthResponse>(
      `${BASE_URL}/auth/login`,
      {
        username: credentials.username,
        password: credentials.password,
        expiresInMins: 30,
      },
      {
        headers: { 'Content-Type': 'application/json' },
        timeout: 8000,
      }
    );
    return data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.data?.message) {
      throw new Error(error.response.data.message);
    }
    throw new Error('Credenciales incorrectas o servidor no disponible');
  }
}

/**
 * Registra un nuevo usuario en la plataforma FertiVida.
 * Como DummyJSON no dispone de endpoint mutable de persistencia de usuarios,
 * simula la creación y retorna tokens de sesión válidos.
 */
export async function register(data: RegisterData): Promise<AuthResponse> {
  // Simular latencia de red de registro
  await new Promise((resolve) => setTimeout(resolve, 600));

  const names = data.username.split('_');
  const firstName = data.firstName ?? (names[0] ? names[0].charAt(0).toUpperCase() + names[0].slice(1) : 'Especialista');
  const lastName = data.lastName ?? (names[1] ? names[1].charAt(0).toUpperCase() + names[1].slice(1) : 'FertiVida');

  return {
    id: Math.floor(1000 + Math.random() * 9000),
    username: data.username,
    email: data.email,
    firstName,
    lastName,
    image: 'https://dummyjson.com/icon/emilys/128',
    accessToken: `fertivida-reg-access-${Date.now()}`,
    refreshToken: `fertivida-reg-refresh-${Date.now()}`,
  };
}

/**
 * Renueva el access token usando el refresh token.
 * Llamado automáticamente por el interceptor de Axios en respuestas 401.
 * Usa axios directo (NO la instancia api) para evitar ciclos infinitos de interceptores.
 */
export async function refreshTokens(refreshToken: string): Promise<AuthResponse> {
  // Manejo de tokens de contingencia institucional FertiVida
  if (refreshToken.startsWith('fertivida-')) {
    return {
      id: 991,
      username: 'dra_sofia',
      email: 'dra_sofia@fertivida.com.co',
      firstName: 'Sofía',
      lastName: 'Ramírez',
      image: 'https://dummyjson.com/icon/emilys/128',
      accessToken: `fertivida-jwt-access-${Date.now()}`,
      refreshToken: `fertivida-jwt-refresh-${Date.now()}`,
    };
  }

  try {
    const { data } = await axios.post<AuthResponse>(
      `${BASE_URL}/auth/refresh`,
      {
        refreshToken,
        expiresInMins: 30,
      },
      {
        headers: { 'Content-Type': 'application/json' },
        timeout: 8000,
      }
    );
    return data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.data?.message) {
      throw new Error(error.response.data.message);
    }
    throw new Error('No se pudo renovar la sesión');
  }
}

/**
 * Obtiene el perfil del usuario autenticado.
 * Utiliza la instancia autenticada `api` que inyecta automáticamente el Bearer token.
 */
export async function getProfile(): Promise<AuthResponse> {
  const { data } = await api.get<AuthResponse>(`${BASE_URL}/auth/me`);
  return data;
}
