// src/components/FormField.tsx
// Componente reutilizable: encapsula Controller + TextInput + error.
// Reutilizado de semana 06 para FertiVida Colombia.

import React from 'react';
import {
  Controller,
  type Control,
  type FieldPath,
  type FieldValues,
} from 'react-hook-form';
import {
  StyleSheet,
  Text,
  TextInput,
  type TextInputProps,
  View,
} from 'react-native';
import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../theme';

export interface FormFieldProps<T extends FieldValues> extends Omit<TextInputProps, 'value' | 'defaultValue'> {
  control: Control<T, any>;
  name: FieldPath<T>;
  label: string;
  errorMessage?: string;
  helperText?: string;
}

export function FormField<T extends FieldValues>({
  control,
  name,
  label,
  errorMessage,
  helperText,
  style,
  ...inputProps
}: FormFieldProps<T>): React.JSX.Element {
  return (
    <View style={styles.field}>
      <View style={styles.labelRow}>
        <Text style={styles.label}>{label}</Text>
        {helperText && !errorMessage ? (
          <Text style={styles.helper}>{helperText}</Text>
        ) : null}
      </View>
      <Controller
        control={control}
        name={name}
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            style={[
              styles.input,
              inputProps.multiline && styles.multilineInput,
              errorMessage ? styles.inputError : null,
              style,
            ]}
            value={value !== undefined && value !== null ? String(value) : ''}
            onChangeText={onChange}
            onBlur={onBlur}
            placeholderTextColor={COLORS.textMuted}
            {...inputProps}
          />
        )}
      />
      {/* minHeight: 16 evita saltos de layout al aparecer/desaparecer el error */}
      {errorMessage ? (
        <Text style={styles.error} numberOfLines={2}>⚠️ {errorMessage}</Text>
      ) : (
        <View style={styles.errorSpacer} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  field: { gap: SPACING.xs, marginBottom: SPACING.xs },
  labelRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  label: { ...TYPOGRAPHY.label, color: COLORS.textSecondary },
  helper: { ...TYPOGRAPHY.caption, fontSize: 11 },
  input: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.sm,
    padding: SPACING.sm + 4,
    color: COLORS.text,
    backgroundColor: COLORS.surface,
    fontSize: 15,
  },
  multilineInput: {
    minHeight: 88,
    textAlignVertical: 'top',
  },
  inputError: { borderColor: COLORS.danger, backgroundColor: 'rgba(239, 68, 68, 0.05)' },
  error: { fontSize: 12, color: COLORS.danger, minHeight: 16, marginTop: 2 },
  errorSpacer: { height: 8 },
});
