// ============================================
// THEME — Semana 02
// Constantes de estilo globales para FertiVida Clínica de Fertilidad.
// Centraliza colores, tipografía, espaciado, radios y medidas del sistema.
// ============================================

export const COLORS = {
  // Fondos
  background: '#0b1329',
  surface: '#121d33',
  surfaceAlt: '#1a2744',

  // Bordes
  border: '#1e2d4a',
  borderLight: '#172540',

  // Texto
  textPrimary: '#f8fafc',
  textSecondary: '#94a3b8',
  textMuted: '#64748b',
  textWhite: '#ffffff',

  // Acento — Azul Institucional FertiVida
  accent: '#38bdf8',
  accentDim: '#38bdf825',

  // Semánticos para Fertilidad
  success: '#10b981',
  successDim: '#10b98125',
  warning: '#f59e0b',
  warningDim: '#f59e0b25',
  error: '#ef4444',
  errorDim: '#ef444425',
  info: '#6366f1',
  infoDim: '#6366f125',
  pink: '#ec4899',
  pinkDim: '#ec489925',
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

  // Line Heights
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
  huge: 60,
} as const;

export const RADIUS = {
  sm: 6,
  md: 8,
  lg: 12,
  xl: 16,
  full: 9999,
} as const;

export const SIZES = {
  inputHeight: 48,
  labelWidth: 85,
  separatorHeight: 1,
  badgePaddingVertical: 3,
  actionChipPaddingVertical: 6,
  clearIconSize: 14,
} as const;
