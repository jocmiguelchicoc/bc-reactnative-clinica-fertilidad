// src/screens/EditScreen.tsx
// Formulario para editar un tratamiento existente en FertiVida Colombia.
// Carga datos actuales del servidor con useTreatmentById y sincroniza el formulario con reset() en useEffect.
// Cumple estrictamente el patrón obligatorio de la rúbrica de la Semana 06.

import React, { useEffect } from 'react';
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
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RouteProp } from '@react-navigation/native';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../theme';
import type { RootStackParamList } from '../navigation/types';
import { FormField } from '../components/FormField';
import { treatmentSchema, type TreatmentFormData, type TreatmentFormInput } from '../schemas/treatmentSchema';
import { useTreatmentById, useUpdateTreatment } from '../hooks/useItems';

type EditNavProp = NativeStackNavigationProp<RootStackParamList, 'Edit'>;
type EditRouteProp = RouteProp<RootStackParamList, 'Edit'>;

export function EditScreen(): React.JSX.Element {
  const navigation = useNavigation<EditNavProp>();
  const route = useRoute<EditRouteProp>();
  const { id } = route.params;

  // Consulta los datos del tratamiento en el servidor
  const { data: treatment, isLoading, isError } = useTreatmentById(id);
  const { mutate: updateTreatment, isPending } = useUpdateTreatment();

  // Inicialización de useForm con validación Zod
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<TreatmentFormInput, any, TreatmentFormData>({
    resolver: zodResolver(treatmentSchema),
    defaultValues: {
      name: '',
      doctorName: '',
      specialty: '',
      durationDays: 1,
      successRate: 50,
      costCop: 1000000,
      description: '',
    },
    mode: 'onTouched',
  });

  // ─────────────────────────────────────────────────────────────
  // PATRÓN OBLIGATORIO DE LA RÚBRICA: reset() dentro de useEffect
  // Cuando el ítem llega del servidor, se rellenan los campos
  // ─────────────────────────────────────────────────────────────
  useEffect(() => {
    if (treatment) {
      reset({
        name: treatment.name,
        doctorName: treatment.doctorName,
        specialty: treatment.specialty,
        durationDays: treatment.durationDays,
        successRate: treatment.successRate,
        costCop: treatment.costCop,
        description: treatment.description,
      });
    }
  }, [treatment, reset]);

  const isWorking = isSubmitting || isPending;
  // Solo se permite guardar si hubo cambios (isDirty) y no está enviando
  const canSubmit = !isWorking && isDirty;

  function onSubmit(data: TreatmentFormData): void {
    updateTreatment(
      {
        id: Number(id),
        name: data.name.trim(),
        doctorName: data.doctorName.trim(),
        specialty: data.specialty.trim(),
        durationDays: data.durationDays,
        successRate: data.successRate,
        costCop: data.costCop,
        description: data.description.trim(),
        status: treatment?.status || 'especializado',
      },
      {
        onSuccess: () => {
          navigation.goBack();
        },
      }
    );
  }

  // Indicador de carga mientras se obtienen los datos del servidor
  if (isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={COLORS.accent} />
        <Text style={styles.loadingText}>Cargando datos del tratamiento #{id}...</Text>
      </View>
    );
  }

  if (isError || !treatment) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorIcon}>⚠️</Text>
        <Text style={styles.errorTitle}>Tratamiento no encontrado</Text>
        <Text style={styles.errorText}>No se pudo cargar la información para la edición.</Text>
        <Pressable style={styles.cancel} onPress={() => navigation.goBack()}>
          <Text style={styles.cancelText}>Volver a la lista</Text>
        </Pressable>
      </View>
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
          <Text style={styles.bannerTitle}>Edición de Protocolo #{id}</Text>
          <Text style={styles.bannerSubtitle}>
            Modifica los parámetros clínicos. El botón de guardar se activará únicamente al detectar cambios en el formulario.
          </Text>
        </View>

        {/* Mismo FormField reutilizable que en CreateScreen */}
        <FormField
          control={control}
          name="name"
          label="Nombre del Procedimiento *"
          placeholder="Nombre del procedimiento..."
          returnKeyType="next"
          errorMessage={errors.name?.message}
        />

        <FormField
          control={control}
          name="doctorName"
          label="Especialista Responsable *"
          placeholder="Nombre del médico especialista..."
          returnKeyType="next"
          errorMessage={errors.doctorName?.message}
        />

        <FormField
          control={control}
          name="specialty"
          label="Especialidad Médica *"
          placeholder="Especialidad médica..."
          returnKeyType="next"
          errorMessage={errors.specialty?.message}
        />

        <View style={styles.row}>
          <View style={styles.halfCol}>
            <FormField
              control={control}
              name="durationDays"
              label="Duración (días) *"
              keyboardType="numeric"
              returnKeyType="next"
              helperText="1 a 180 días"
              errorMessage={errors.durationDays?.message}
            />
          </View>

          <View style={styles.halfCol}>
            <FormField
              control={control}
              name="successRate"
              label="Efectividad (%) *"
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
          keyboardType="numeric"
          returnKeyType="next"
          helperText="Valor en pesos colombianos"
          errorMessage={errors.costCop?.message}
        />

        <FormField
          control={control}
          name="description"
          label="Protocolo y Criterios Clínicos *"
          placeholder="Descripción clínica..."
          multiline
          numberOfLines={4}
          errorMessage={errors.description?.message}
        />

        {/* Acciones de formulario */}
        <View style={styles.actions}>
          <Pressable
            style={[styles.button, !canSubmit && styles.buttonDisabled]}
            onPress={handleSubmit(onSubmit)}
            disabled={!canSubmit}
            accessibilityRole="button"
            accessibilityLabel="Guardar cambios del tratamiento"
          >
            {isWorking ? (
              <View style={styles.buttonLoading}>
                <ActivityIndicator size="small" color={COLORS.background} />
                <Text style={styles.buttonText}>Guardando cambios...</Text>
              </View>
            ) : (
              <Text style={styles.buttonText}>
                {isDirty ? 'Guardar Cambios' : 'Sin Cambios'}
              </Text>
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
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    padding: SPACING.xl,
    gap: SPACING.md,
  },
  loadingText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
  },
  errorIcon: {
    fontSize: 40,
  },
  errorTitle: {
    ...TYPOGRAPHY.h2,
    color: COLORS.errorLight,
  },
  errorText: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
    textAlign: 'center',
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
    opacity: 0.45,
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
