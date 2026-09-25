// ============================================
// THEME — Tokens de diseño institucionales FertiVida Colombia
// Paleta clínica en modo oscuro con acentos bio-médicos
// ============================================
export const theme = {
  colors: {
    background: '#0b1329',
    surface: '#121d33',
    surfaceHover: '#1a2744',
    border: '#1e2d4a',
    primary: '#38bdf8',
    primaryLight: '#7dd3fc',
    success: '#10b981',
    danger: '#ef4444',
    warning: '#f59e0b',
    text: '#f8fafc',
    textSecondary: '#94a3b8',
    textMuted: '#64748b',
    brand: '#38bdf8',
    accentPink: '#ec4899',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },
  radius: {
    sm: 6,
    md: 10,
    lg: 16,
    full: 9999,
  },
  fontSize: {
    xs: 11,
    sm: 13,
    md: 15,
    lg: 18,
    xl: 22,
    xxl: 28,
  },
} as const;

export type Theme = typeof theme;
