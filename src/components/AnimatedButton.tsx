import React, { useRef } from 'react';
import {
  Animated,
  Pressable,
  StyleSheet,
  Text,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { theme } from '../theme';

type Variant = 'primary' | 'accent' | 'danger' | 'ghost';

interface AnimatedButtonProps {
  title: string;
  onPress: () => void;
  variant?: Variant;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}

/**
 * AnimatedButton — Botón con "tap" en dos fases.
 *
 *   onPressIn  → Animated.timing: scale 1 → 0.9 y opacity 1 → 0.8 (100ms, respuesta inmediata)
 *   onPressOut → Animated.spring: scale 0.9 → 1 con rebote + opacity de vuelta a 1
 *
 * scale y opacity son compatibles con el driver nativo → useNativeDriver: true.
 */
export function AnimatedButton({
  title,
  onPress,
  variant = 'primary',
  disabled = false,
  style,
}: AnimatedButtonProps): React.JSX.Element {
  const scale = useRef(new Animated.Value(1)).current;
  const opacity = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.parallel([
      Animated.timing(scale, { toValue: 0.9, duration: 100, useNativeDriver: true }),
      Animated.timing(opacity, { toValue: 0.8, duration: 100, useNativeDriver: true }),
    ]).start();
  };

  const handlePressOut = () => {
    Animated.parallel([
      Animated.spring(scale, { toValue: 1, bounciness: 12, speed: 14, useNativeDriver: true }),
      Animated.timing(opacity, { toValue: 1, duration: 150, useNativeDriver: true }),
    ]).start();
  };

  return (
    <Pressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityState={{ disabled }}
    >
      <Animated.View
        style={[
          styles.base,
          styles[variant],
          disabled && styles.disabled,
          style,
          { opacity, transform: [{ scale }] },
        ]}
      >
        <Text style={[styles.text, variant === 'ghost' && styles.ghostText]}>{title}</Text>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: theme.radius.md,
    paddingVertical: 12,
    paddingHorizontal: theme.spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primary: { backgroundColor: theme.colors.primary },
  accent: { backgroundColor: theme.colors.accent },
  danger: { backgroundColor: theme.colors.danger },
  ghost: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  disabled: { backgroundColor: theme.colors.surfaceHover },
  text: {
    color: '#fff',
    fontWeight: '700',
    fontSize: theme.fontSize.md,
  },
  ghostText: { color: theme.colors.textSecondary },
});
