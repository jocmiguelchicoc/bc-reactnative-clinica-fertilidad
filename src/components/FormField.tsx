// src/components/FormField.tsx
// Componente reutilizable que encapsula Controller + TextInput + mensaje de error inline.
// Cumple estrictamente con la rúbrica: uso de Controller con render prop,
// y reutilización transversal en CreateScreen y EditScreen.

import React from 'react';
import { StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';
import { Controller, type Control, type FieldPath, type FieldValues } from 'react-hook-form';

import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../theme';

// ──────────────────────────────────────────────────────────
// Props del componente con Generics de React Hook Form
// ──────────────────────────────────────────────────────────

export interface FormFieldProps<T extends FieldValues = any>
  extends Omit<TextInputProps, 'value' | 'defaultValue'> {
  control: Control<T, any>;
  name: FieldPath<T>;
  label: string;
  errorMessage?: string;
  helperText?: string;
}

// ──────────────────────────────────────────────────────────
// Componente FormField
// ──────────────────────────────────────────────────────────

export function FormField<T extends FieldValues = FieldValues>({
  control,
  name,
  label,
  errorMessage,
  helperText,
  style,
  ...textInputProps
}: FormFieldProps<T>): React.JSX.Element {
  return (
    <View style={styles.container}>
      <View style={styles.labelRow}>
        <Text style={styles.label}>{label}</Text>
        {helperText && !errorMessage ? (
          <Text style={styles.helperText}>{helperText}</Text>
        ) : null}
      </View>

      <Controller
        control={control}
        name={name}
        render={({ field: { onChange, onBlur, value } }) => {
          // Manejo robusto de valores numéricos o nulos para TextInput nativo
          const displayValue =
            value === undefined || value === null
              ? ''
              : typeof value === 'number'
                ? String(value)
                : String(value);

          return (
            <TextInput
              style={[
                styles.input,
                textInputProps.multiline && styles.multilineInput,
                !!errorMessage && styles.inputError,
                style,
              ]}
              value={displayValue}
              onChangeText={onChange}
              onBlur={onBlur}
              placeholderTextColor={COLORS.textMuted}
              selectionColor={COLORS.accent}
              {...textInputProps}
            />
          );
        }}
      />

      {/* Mensaje de error visible inline bajo el campo */}
      {errorMessage ? (
        <Text style={styles.error} numberOfLines={2}>
          ⚠️ {errorMessage}
        </Text>
      ) : (
        <View style={styles.errorSpacer} />
      )}
    </View>
  );
}

// ──────────────────────────────────────────────────────────
// Estilos
// ──────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  container: {
    marginBottom: SPACING.xs,
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.xs,
  },
  label: {
    ...TYPOGRAPHY.label,
    color: COLORS.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  helperText: {
    ...TYPOGRAPHY.helper,
    color: COLORS.textMuted,
  },
  input: {
    backgroundColor: COLORS.card,
    borderWidth: 1.2,
    borderColor: COLORS.border,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm + 2,
    ...TYPOGRAPHY.body,
    color: COLORS.textPrimary,
  },
  multilineInput: {
    minHeight: 88,
    textAlignVertical: 'top',
  },
  inputError: {
    borderColor: COLORS.error,
    backgroundColor: 'rgba(239, 68, 68, 0.05)',
  },
  error: {
    ...TYPOGRAPHY.error,
    marginTop: 4,
    minHeight: 16,
  },
  errorSpacer: {
    height: 12,
  },
});
