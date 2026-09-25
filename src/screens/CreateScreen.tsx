// src/screens/CreateScreen.tsx
// Formulario de Registro de Nuevo Tratamiento — FertiVida Colombia
// Implementado con React Hook Form, validación Zod tipada, FormField reutilizable
// y mutación con TanStack Query v5.

import React from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../theme';
import type { RootStackParamList } from '../navigation/types';
import { FormField } from '../components/FormField';
import { treatmentSchema, type TreatmentFormData, type TreatmentFormInput } from '../schemas/treatmentSchema';
import { useCreateTreatment } from '../hooks/useItems';

type CreateNavProp = NativeStackNavigationProp<RootStackParamList, 'Create'>;

export function CreateScreen(): React.JSX.Element {
  const navigation = useNavigation<CreateNavProp>();
  const { mutate: createTreatment, isPending } = useCreateTreatment();

  // Inicialización de useForm con zodResolver y tipos inferidos
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<TreatmentFormInput, any, TreatmentFormData>({
    resolver: zodResolver(treatmentSchema),
    defaultValues: {
      name: '',
      doctorName: '',
      specialty: 'Reproducción Asistida',
      durationDays: 20,
      successRate: 70,
      costCop: 10000000,
      description: '',
    },
    mode: 'onTouched',
  });

  const isWorking = isSubmitting || isPending;
  const canSubmit = !isWorking;

  // Envío del formulario validado por Zod al servidor
  function onSubmit(data: TreatmentFormData): void {
    createTreatment(
      {
        name: data.name.trim(),
        doctorName: data.doctorName.trim(),
        specialty: data.specialty.trim(),
        durationDays: data.durationDays,
        successRate: data.successRate,
        costCop: data.costCop,
        description: data.description.trim(),
        status: data.successRate >= 70 ? 'avanzado' : 'especializado',
      },
      {
        onSuccess: () => {
          navigation.goBack();
        },
      }
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.banner}>
          <Text style={styles.bannerTitle}>Registro Clínico FertiVida</Text>
          <Text style={styles.bannerSubtitle}>
            Ingresa la información técnica del protocolo de fertilidad. Todos los campos con (*) son validados por Zod.
          </Text>
        </View>

        {/* Campos de texto con FormField reutilizable */}
        <FormField
          control={control}
          name="name"
          label="Nombre del Procedimiento *"
          placeholder="Ej: Fecundación In Vitro Avanzada"
          returnKeyType="next"
          errorMessage={errors.name?.message}
        />

        <FormField
          control={control}
          name="doctorName"
          label="Especialista Responsable *"
          placeholder="Ej: Dra. Sofía Ramírez"
          returnKeyType="next"
          errorMessage={errors.doctorName?.message}
        />

        <FormField
          control={control}
          name="specialty"
          label="Especialidad Médica *"
          placeholder="Ej: Embriología y Genética Reproductiva"
          returnKeyType="next"
          errorMessage={errors.specialty?.message}
        />

        {/* Campos numéricos conectados con z.coerce.number() */}
        <View style={styles.row}>
          <View style={styles.halfCol}>
            <FormField
              control={control}
              name="durationDays"
              label="Duración (días) *"
              placeholder="15"
              keyboardType="numeric"
              returnKeyType="next"
              helperText="Entre 1 y 180 días"
              errorMessage={errors.durationDays?.message}
            />
          </View>

          <View style={styles.halfCol}>
            <FormField
              control={control}
              name="successRate"
              label="Efectividad (%) *"
              placeholder="75"
              keyboardType="numeric"
              returnKeyType="next"
              helperText="1 a 100%"
              errorMessage={errors.successRate?.message}
            />
          </View>
        </View>

        <FormField
          control={control}
          name="costCop"
          label="Costo Estimado (COP) *"
          placeholder="Ej: 12000000"
          keyboardType="numeric"
          returnKeyType="next"
          helperText="Valor en pesos colombianos"
          errorMessage={errors.costCop?.message}
        />

        <FormField
          control={control}
          name="description"
          label="Protocolo y Criterios Clínicos *"
          placeholder="Describe los requerimientos, indicaciones médicas y fases del tratamiento..."
          multiline
          numberOfLines={4}
          errorMessage={errors.description?.message}
        />

        {/* Botones de acción con bloqueo y feedback de carga */}
        <View style={styles.actions}>
          <Pressable
            style={[styles.button, !canSubmit && styles.buttonDisabled]}
            onPress={handleSubmit(onSubmit)}
            disabled={!canSubmit}
            accessibilityRole="button"
            accessibilityLabel="Guardar nuevo tratamiento"
          >
            {isWorking ? (
              <View style={styles.buttonLoading}>
                <ActivityIndicator size="small" color={COLORS.background} />
                <Text style={styles.buttonText}>Registrando protocolo...</Text>
              </View>
            ) : (
              <Text style={styles.buttonText}>Registrar Tratamiento</Text>
            )}
          </Pressable>

          <Pressable
            style={styles.cancel}
            onPress={() => navigation.goBack()}
            disabled={isWorking}
          >
            <Text style={styles.cancelText}>Cancelar y volver</Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

// ──────────────────────────────────────────────
// ESTILOS
// ──────────────────────────────────────────────

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  container: {
    flex: 1,
  },
  content: {
    padding: SPACING.md,
    gap: SPACING.xs,
    paddingBottom: SPACING.xxl,
  },
  banner: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
  },
  bannerTitle: {
    ...TYPOGRAPHY.h3,
    color: COLORS.accent,
  },
  bannerSubtitle: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    marginTop: 4,
    lineHeight: 16,
  },
  row: {
    flexDirection: 'row',
    gap: SPACING.md,
  },
  halfCol: {
    flex: 1,
  },
  actions: {
    gap: SPACING.sm,
    marginTop: SPACING.md,
  },
  button: {
    backgroundColor: COLORS.accent,
    borderRadius: RADIUS.md,
    paddingVertical: SPACING.md,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
  },
  buttonLoading: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  buttonText: {
    ...TYPOGRAPHY.body,
    fontWeight: '700',
    color: COLORS.background,
  },
  cancel: {
    alignItems: 'center',
    paddingVertical: SPACING.sm,
  },
  cancelText: {
    ...TYPOGRAPHY.body,
    color: COLORS.textMuted,
  },
});
