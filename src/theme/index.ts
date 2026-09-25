// src/theme/index.ts
// Estandarización de Temas Institucionales — FertiVida Colombia
// Paleta, tipografía y espaciado para Semana 07 (Persistencia Local)

export const COLORS = {
  background:   '#0b1329',
  surface:      '#121d33',
  surfaceHigh:  '#1a2744',
  accent:       '#38bdf8',
  accentLight:  '#7dd3fc',
  accentPurple: '#ec4899',
  success:      '#10b981',
  successDim:   'rgba(16, 185, 129, 0.15)',
  warning:      '#f59e0b',
  warningDim:   'rgba(245, 158, 11, 0.15)',
  danger:       '#ef4444',
  error:        '#ef4444',
  text:         '#f8fafc',
  textPrimary:  '#f8fafc',
  textSecondary:'#94a3b8',
  textMuted:    '#64748b',
  border:       '#1e2d4a',
  borderLight:  '#2a3c61',
} as const;

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const RADIUS = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  full: 9999,
} as const;

export const TYPOGRAPHY = {
  heading:  { fontSize: 22, fontWeight: '700' as const, color: COLORS.text },
  subtitle: { fontSize: 18, fontWeight: '700' as const, color: COLORS.accent },
  title:    { fontSize: 17, fontWeight: '600' as const, color: COLORS.text },
  body:     { fontSize: 15, fontWeight: '400' as const, color: COLORS.text },
  caption:  { fontSize: 13, fontWeight: '400' as const, color: COLORS.textMuted },
  label:    { fontSize: 13, fontWeight: '600' as const, color: COLORS.textSecondary },
} as const;
