// ============================================
// TIPOS GLOBALES — week-08 Autenticación
// ============================================

/** Tokens recibidos del server al autenticarse */
export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

/** Datos del usuario autenticado */
export interface AuthUser {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  image?: string;
  // TODO: Agrega propiedades específicas de tu dominio
  // Ejemplo (Biblioteca): borrowedBooksCount?: number
  // Ejemplo (Gimnasio): membershipType?: 'basic' | 'premium'
  // Ejemplo (Farmacia): accountBalance?: number
}

/** Payload decodificado del JWT */
export interface JwtPayload {
  sub: number;
  username: string;
  iat: number;
  exp: number;
}

/** Credentials para login */
export interface LoginCredentials {
  username: string;
  password: string;
}

/** Datos para registro */
export interface RegisterData {
  username: string;
  email: string;
  password: string;
  firstName?: string;
  lastName?: string;
}

/** Respuesta del endpoint /auth/login y /auth/refresh */
export interface AuthResponse extends AuthTokens {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  image: string;
}

// ============================================
// DOMINIO — Clínica de fertilidad
// patients · treatments · doctors · cycles
// ============================================

export type TreatmentType =
  | 'FIV'
  | 'ICSI'
  | 'IIU'
  | 'Ovodonación'
  | 'Criopreservación';

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
}

export interface Treatment {
  type: TreatmentType;
  /** Nombre largo para mostrar en el detalle */
  label: string;
  /** Etapas del ciclo en orden */
  stages: string[];
}

export interface Cycle {
  /** Número de intento (1 = primer ciclo) */
  number: number;
  /** Día actual dentro del ciclo */
  currentDay: number;
  /** Duración estimada del ciclo en días */
  totalDays: number;
  /** Fecha de inicio ISO (YYYY-MM-DD) */
  startDate: string;
}

export interface Patient {
  id: string;
  name: string;
  age: number;
  treatment: Treatment;
  doctor: Doctor;
  cycle: Cycle;
}
