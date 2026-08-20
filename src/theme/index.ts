// ============================================
// THEME — Semana 03
// Constantes de estilo globales para FertiVida Clínica de Fertilidad.
// Centraliza colores, tipografía, espaciado y radios del sistema.
// ============================================

export const COLORS = {
  // Fondos
  background: '#0d1117',
  surface: '#161b22',
  surfaceAlt: '#21262d',

  // Bordes
  border: '#30363d',
  borderLight: '#21262d',

  // Texto
  textPrimary: '#e6edf3',
  textSecondary: '#8b949e',
  textMuted: '#6e7681',

  // Acento — Azul Institucional FertiVida
  accent: '#61DAFB',
  accentDim: '#61DAFB33',

  // Semánticos para Fertilidad
  success: '#3fb950',
  successDim: '#3fb95033',
  warning: '#f0883e',
  warningDim: '#f0883e33',
  error: '#f85149',
  errorDim: '#f8514933',
  info: '#58a6ff',
  infoDim: '#58a6ff33',
  pink: '#ec4899',
  pinkDim: '#ec489933',
} as const;

export const TYPOGRAPHY = {
  // Tamaños de fuente
  size: {
    xs: 11,
    sm: 13,
    base: 15,
    md: 17,
    lg: 20,
    xl: 24,
    xxl: 30,
    icon: 40,
  },

  // Pesos
  weight: {
    regular: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
  },

  // Interlineado
  lineHeight: {
    sm: 18,
    base: 20,
    md: 24,
  },
} as const;

export const SPACING = {
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
} as const;

export const RADIUS = {
  sm: 6,
  md: 8,
  lg: 12,
  xl: 16,
  full: 9999,
} as const;
