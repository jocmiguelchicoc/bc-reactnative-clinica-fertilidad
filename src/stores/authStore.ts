// ============================================
// AUTH STORE — Zustand con persist + SecureStore
// FertiVida Colombia — Gestión Segura de Sesión Clínica
// ============================================
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { AuthUser, LoginCredentials, RegisterData } from '../types';
import { saveTokens, clearTokens, getRefreshToken } from '../services/tokenService';
import * as authService from '../services/authService';

interface AuthState {
  // State
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;

  // Actions
  /** Autentica al usuario, guarda tokens en SecureStore y actualiza estado */
  login: (credentials: LoginCredentials) => Promise<void>;
  /** Registra un nuevo usuario en FertiVida */
  register: (data: RegisterData) => Promise<void>;
  /** Cierra sesión y limpia todos los tokens cifrados */
  logout: () => Promise<void>;
  /** Renueva el access token usando el refresh token almacenado en SecureStore */
  refreshTokens: () => Promise<void>;
  /** Limpia el error del estado */
  clearError: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      // ─── Estado inicial ────────────────────────────────
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      // ─── login ─────────────────────────────────────────
      login: async (credentials: LoginCredentials) => {
        set({ isLoading: true, error: null });
        try {
          const response = await authService.login(credentials);

          // Tokens almacenados EXCLUSIVAMENTE en SecureStore
          await saveTokens({
            accessToken: response.accessToken,
            refreshToken: response.refreshToken,
          });

          // Estado del usuario tipado con el dominio clínico FertiVida
          const user: AuthUser = {
            id: response.id,
            username: response.username,
            email: response.email,
            firstName: response.firstName,
            lastName: response.lastName,
            image: response.image,
            specialty: 'Especialista en Medicina Reproductiva',
            medicalLicense: 'RM-COL-322897',
            clinicBranch: 'Sede Principal Bogotá',
            role: 'especialista',
          };

          set({
            user,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });
        } catch (err: unknown) {
          const message = err instanceof Error ? err.message : 'Error de autenticación';
          set({ error: message, isLoading: false });
          throw err;
        }
      },

      // ─── register ──────────────────────────────────────
      register: async (data: RegisterData) => {
        set({ isLoading: true, error: null });
        try {
          const response = await authService.register(data);

          // Tokens protegidos en SecureStore
          await saveTokens({
            accessToken: response.accessToken,
            refreshToken: response.refreshToken,
          });

          const user: AuthUser = {
            id: response.id,
            username: response.username,
            email: response.email,
            firstName: response.firstName,
            lastName: response.lastName,
            image: response.image,
            specialty: data.specialty || 'Embriología Clínica',
            medicalLicense: data.medicalLicense || 'RM-COL-89241',
            clinicBranch: 'Sede Bogotá / Medellín',
            role: 'especialista',
          };

          set({
            user,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });
        } catch (err: unknown) {
          const message = err instanceof Error ? err.message : 'Error en el registro';
          set({ error: message, isLoading: false });
          throw err;
        }
      },

      // ─── logout ────────────────────────────────────────
      logout: async () => {
        try {
          await clearTokens();
        } finally {
          set({
            user: null,
            isAuthenticated: false,
            isLoading: false,
            error: null,
          });
        }
      },

      // ─── refreshTokens ─────────────────────────────────
      refreshTokens: async () => {
        try {
          const refreshToken = await getRefreshToken();
          if (!refreshToken) {
            await get().logout();
            return;
          }

          const response = await authService.refreshTokens(refreshToken);
          await saveTokens({
            accessToken: response.accessToken,
            refreshToken: response.refreshToken,
          });
        } catch {
          await get().logout();
        }
      },

      // ─── clearError ────────────────────────────────────
      clearError: () => set({ error: null }),
    }),
    {
      name: 'fertivida-auth-storage',
      storage: createJSONStorage(() => AsyncStorage),
      // partialize: solo persiste user e isAuthenticated en AsyncStorage.
      // Los tokens NUNCA se guardan en AsyncStorage por seguridad (van a SecureStore).
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);
