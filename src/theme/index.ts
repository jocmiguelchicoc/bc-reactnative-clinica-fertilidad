// src/theme/index.ts
// Estandarización de Temas Institucionales — FertiVida Colombia

export const COLORS = {
  background: '#0b1329',
  surface: '#121d33',
  surfaceAlt: '#1a2744',
  border: '#1e2d4a',
  borderLight: '#2a3c61',
  textPrimary: '#f8fafc',
  textSecondary: '#94a3b8',
  textMuted: '#64748b',
  accent: '#38bdf8',
  accentDim: 'rgba(56, 189, 248, 0.12)',
  success: '#10b981',
  successDim: 'rgba(16, 185, 129, 0.12)',
  warning: '#f59e0b',
  warningDim: 'rgba(245, 158, 11, 0.12)',
  info: '#6366f1',
  infoDim: 'rgba(99, 102, 241, 0.12)',
  pink: '#ec4899',
  pinkDim: 'rgba(236, 72, 153, 0.12)',
  error: '#ef4444',
  errorDim: 'rgba(239, 68, 68, 0.12)',
} as const;

export const TYPOGRAPHY = {
  size: {
    xs: 11,
    sm: 13,
    base: 15,
    md: 17,
    lg: 20,
    xl: 24,
    xxl: 30,
  },
  weight: {
    regular: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
  },
  lineHeight: {
    xs: 14,
    sm: 18,
    base: 22,
    md: 26,
    lg: 32,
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
