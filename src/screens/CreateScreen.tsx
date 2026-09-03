// src/screens/CreateScreen.tsx
// Pantalla de Creación — Semana 05 Networking y TanStack Query v5 (useMutation).

import React, { useState } from 'react';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../theme';
import type { HomeStackParamList } from '../navigation/types';
import type { TreatmentStatus } from '../types';
import { useCreateTreatment } from '../hooks/useCreateTreatment';

type CreateScreenNavigationProp = NativeStackNavigationProp<
  HomeStackParamList,
  'CreateTreatment'
>;

export function CreateScreen(): React.JSX.Element {
  const navigation = useNavigation<CreateScreenNavigationProp>();
  const { mutate: createTreatmentMutation, isPending } = useCreateTreatment();

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [doctorName, setDoctorName] = useState('');
  const [specialty, setSpecialty] = useState('');
  const [successRate, setSuccessRate] = useState('80%');
  const [durationDays, setDurationDays] = useState('20');
  const [costCop, setCostCop] = useState('$10.000.000 COP');
  const [requirements, setRequirements] = useState('Evaluación ginecológica inicial.');
  const [branches, setBranches] = useState('Bogotá Chicó · Medellín Poblado');
  const [status, setStatus] = useState<TreatmentStatus>('disponible');

  function handleSubmit(): void {
    if (!name.trim() || !description.trim() || !doctorName.trim()) {
      Alert.alert('Campos requeridos', 'Por favor completa el nombre del tratamiento, descripción y especialista.');
      return;
    }

    createTreatmentMutation(
      {
        name,
        description,
        doctorName,
        specialty: specialty || 'Reproducción Asistida',
        successRate,
        durationDays: parseInt(durationDays, 10) || 15,
        costCop,
        requirements,
        branches,
        status,
      },
      {
        onSuccess: () => {
          Alert.alert('Éxito', 'El procedimiento fue registrado en el catálogo de FertiVida.', [
            { text: 'OK', onPress: () => navigation.goBack() },
          ]);
        },
        onError: (err: Error) => {
          Alert.alert('Error', err.message || 'No se pudo guardar el procedimiento.');
        },
      }
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.formTitle}>Registrar Tratamiento de Fertilidad</Text>

      <Text style={styles.label}>Nombre del Procedimiento *</Text>
      <TextInput
        style={styles.input}
        placeholder="Ej. FIV con Ovodonación"
        placeholderTextColor={COLORS.textMuted}
        value={name}
        onChangeText={setName}
      />

      <Text style={styles.label}>Descripción Clínica *</Text>
      <TextInput
        style={[styles.input, styles.multiline]}
        placeholder="Detalles y alcance del procedimiento..."
        placeholderTextColor={COLORS.textMuted}
        value={description}
        onChangeText={setDescription}
        multiline
        numberOfLines={3}
      />

      <Text style={styles.label}>Especialista Responsable *</Text>
      <TextInput
        style={styles.input}
        placeholder="Ej. Dra. María Fernanda Gómez"
        placeholderTextColor={COLORS.textMuted}
        value={doctorName}
        onChangeText={setDoctorName}
      />

      <Text style={styles.label}>Especialidad</Text>
      <TextInput
        style={styles.input}
        placeholder="Ej. Embrióloga Clínica"
        placeholderTextColor={COLORS.textMuted}
        value={specialty}
        onChangeText={setSpecialty}
      />

      <Text style={styles.label}>Tasa de Éxito Estimada</Text>
      <TextInput
        style={styles.input}
        placeholder="Ej. 78%"
        placeholderTextColor={COLORS.textMuted}
        value={successRate}
        onChangeText={setSuccessRate}
      />

      <Text style={styles.label}>Inversión Estimada (COP)</Text>
      <TextInput
        style={styles.input}
        placeholder="Ej. $14.000.000 COP"
        placeholderTextColor={COLORS.textMuted}
        value={costCop}
        onChangeText={setCostCop}
      />

      <Pressable
        style={[styles.submitBtn, isPending && styles.submitBtnDisabled]}
        onPress={handleSubmit}
        disabled={isPending}
      >
        {isPending ? (
          <ActivityIndicator color={COLORS.background} />
        ) : (
          <Text style={styles.submitBtnText}>Guardar en la API</Text>
        )}
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    padding: SPACING.base,
    paddingBottom: SPACING.xxl,
  },
  formTitle: {
    fontSize: TYPOGRAPHY.size.lg,
    fontWeight: TYPOGRAPHY.weight.bold,
    color: COLORS.textPrimary,
    marginBottom: SPACING.lg,
  },
  label: {
    fontSize: TYPOGRAPHY.size.xs,
    fontWeight: TYPOGRAPHY.weight.semibold,
    color: COLORS.textSecondary,
    marginBottom: SPACING.xs,
    textTransform: 'uppercase',
  },
  input: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.base,
    paddingVertical: SPACING.md,
    color: COLORS.textPrimary,
    fontSize: TYPOGRAPHY.size.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: SPACING.md,
  },
  multiline: {
    height: 80,
    textAlignVertical: 'top',
  },
  submitBtn: {
    backgroundColor: COLORS.accent,
    borderRadius: RADIUS.lg,
    paddingVertical: SPACING.md,
    alignItems: 'center',
    marginTop: SPACING.md,
  },
  submitBtnDisabled: {
    opacity: 0.6,
  },
  submitBtnText: {
    color: COLORS.background,
    fontSize: TYPOGRAPHY.size.base,
    fontWeight: TYPOGRAPHY.weight.bold,
  },
});
