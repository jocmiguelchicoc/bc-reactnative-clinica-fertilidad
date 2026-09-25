import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import { theme } from '../theme';

interface ProgressBarProps {
  /** Valor entre 0 y 1 (ej. día actual / duración del ciclo) */
  progress: number;
  label?: string;
  /** Texto a la derecha; por defecto el porcentaje */
  valueText?: string;
  height?: number;
  duration?: number;
  /** Retraso antes de animar (útil cuando la pantalla también está entrando) */
  delay?: number;
}

/**
 * ProgressBar — Progreso del ciclo de tratamiento.
 *
 * Un único Animated.Value (0 → progress) se interpola en:
 *   width:           0 → 1  ⇒  '0%' → '100%'
 *   backgroundColor: 0 → 0.5 → 1  ⇒  rojo → amarillo → verde
 *
 * ⚠️ width y backgroundColor NO son soportadas por el driver nativo,
 * por eso aquí (y solo aquí) useNativeDriver es false. Es intencional.
 */
export function ProgressBar({
  progress,
  label,
  valueText,
  height = 10,
  duration = 800,
  delay = 0,
}: ProgressBarProps): React.JSX.Element {
  const clamped = Math.min(Math.max(progress, 0), 1);
  const anim = useRef(new Animated.Value(0)).current;

  // Se anima al montar y cada vez que cambia el progreso (ej. "Avanzar día")
  useEffect(() => {
    Animated.timing(anim, {
      toValue: clamped,
      duration,
      delay,
      useNativeDriver: false, // width / color → requieren el driver JS
    }).start();
  }, [anim, clamped, duration, delay]);

  const width = anim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  const backgroundColor = anim.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: ['#ef4444', '#facc15', '#22c55e'],
  });

  return (
    <View style={styles.container}>
      {label ? (
        <View style={styles.row}>
          <Text style={styles.label}>{label}</Text>
          <Text style={styles.value}>{valueText ?? `${Math.round(clamped * 100)}%`}</Text>
        </View>
      ) : null}
      <View
        style={[styles.track, { height, borderRadius: height / 2 }]}
        accessibilityRole="progressbar"
        accessibilityValue={{ min: 0, max: 100, now: Math.round(clamped * 100) }}
      >
        <Animated.View
          style={[styles.fill, { width, backgroundColor, borderRadius: height / 2 }]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: 6 },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
  },
  label: {
    fontSize: theme.fontSize.xs,
    color: theme.colors.textSecondary,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  value: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.text,
    fontWeight: '700',
  },
  track: {
    width: '100%',
    backgroundColor: theme.colors.background,
    overflow: 'hidden',
  },
  fill: { height: '100%' },
});
