// src/theme/index.ts
// Estandarización de Temas Institucionales — FertiVida Colombia
// Paleta, tipografía y espaciado para Formularios y UI

import { StyleSheet } from 'react-native';

export const COLORS = {
  background: '#0b1329',
  surface: '#121d33',
  surfaceAlt: '#1a2744',
  card: '#121d33',
  border: '#1e2d4a',
  borderLight: '#2a3c61',
  text: '#f8fafc',
  textPrimary: '#f8fafc',
  textSecondary: '#94a3b8',
  textMuted: '#64748b',
  accent: '#38bdf8',
  accentLight: '#7dd3fc',
  accentDim: 'rgba(56, 189, 248, 0.12)',
  pink: '#ec4899',
  pinkDim: 'rgba(236, 72, 153, 0.12)',
  success: '#10b981',
  successDim: 'rgba(16, 185, 129, 0.12)',
  warning: '#f59e0b',
  warningDim: 'rgba(245, 158, 11, 0.12)',
  error: '#ef4444',
  errorLight: '#fca5a5',
  errorDim: 'rgba(239, 68, 68, 0.12)',
} as const;

export const SPACING = {
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 32,
} as const;

export const RADIUS = {
  sm: 6,
  md: 10,
  lg: 14,
  xl: 18,
  full: 9999,
} as const;

export const TYPOGRAPHY = StyleSheet.create({
  h1: { fontSize: 24, fontWeight: '700', color: COLORS.textPrimary },
  h2: { fontSize: 20, fontWeight: '700', color: COLORS.textPrimary },
  h3: { fontSize: 16, fontWeight: '600', color: COLORS.textPrimary },
  body: { fontSize: 14, fontWeight: '400', color: COLORS.textPrimary },
  label: { fontSize: 12, fontWeight: '600', color: COLORS.textSecondary },
  caption: { fontSize: 12, fontWeight: '400', color: COLORS.textMuted },
  error: { fontSize: 12, fontWeight: '500', color: COLORS.errorLight },
  helper: { fontSize: 11, fontWeight: '400', color: COLORS.textMuted },
});
