// ============================================
// TIPOS GLOBALES — week-08 Autenticación
// FertiVida Colombia — Clínica de Fertilidad
// ============================================

/** Tokens recibidos del server al autenticarse */
export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

/** Datos del usuario autenticado en FertiVida */
export interface AuthUser {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  image?: string;
  // Propiedades institucionales del dominio FertiVida
  medicalLicense?: string;
  specialty?: string;
  clinicBranch?: string;
  role?: 'especialista' | 'paciente' | 'embriologo';
}

/** Payload decodificado del JWT */
export interface JwtPayload {
  sub: number;
  username: string;
  iat: number;
  exp: number;
}

/** Credenciales para login */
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
  medicalLicense?: string;
  specialty?: string;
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

/** Entidad del dominio clínico para HomeScreen */
export interface FertilityProtocol {
  id: number;
  title: string;
  specialty: string;
  successRate: number;
  durationDays: number;
  costCop: number;
  status: 'disponible' | 'especializado' | 'alta_complejidad';
  doctor: string;
}
