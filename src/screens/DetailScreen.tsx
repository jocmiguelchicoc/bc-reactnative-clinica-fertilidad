// src/screens/DetailScreen.tsx
// Pantalla de detalle — recibe los datos del tratamiento seleccionado via params.
// Los params llegan del Stack Navigator cuando se llama navigate('HomeDetail', {...}).

import React from 'react';
import type { NativeStackRouteProp } from '@react-navigation/native-stack';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../theme';
import type { HomeStackParamList } from '../navigation/types';

// Tipo del route hook para leer los params tipados de esta pantalla
type DetailScreenRouteProp = NativeStackRouteProp<HomeStackParamList, 'HomeDetail'>;

/**
 * Componente auxiliar para mostrar un campo de información con etiqueta y valor.
 */
function InfoField({ label, value }: { label: string; value: string }): React.JSX.Element {
  return (
    <View style={styles.field}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <Text style={styles.fieldValue}>{value}</Text>
    </View>
  );
}

export function DetailScreen(): React.JSX.Element {
  const navigation = useNavigation();
  const route = useRoute<DetailScreenRouteProp>();
  const {
    id,
    name,
    description,
    doctorName,
    specialty,
    successRate,
    durationDays,
    costCop,
    requirements,
    branches,
  } = route.params;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Botón de regreso con navigation.goBack() explícito */}
      <Pressable
        style={({ pressed }) => [styles.backButton, pressed && styles.backButtonPressed]}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.backButtonText}>← Volver al Catálogo</Text>
      </Pressable>

      {/* Badge con ID del tratamiento */}
      <View style={styles.idBadge}>
        <Text style={styles.idBadgeText}>{id}</Text>
      </View>

      {/* Nombre del tratamiento */}
      <Text style={styles.treatmentName}>{name}</Text>

      {/* Descripción completa */}
      <View style={styles.descriptionBox}>
        <Text style={styles.descriptionText}>{description}</Text>
      </View>

      {/* Sección: Información Clínica */}
      <Text style={styles.sectionTitle}>📋 Información Clínica</Text>

      <InfoField label="Especialista" value={doctorName} />
      <InfoField label="Especialidad" value={specialty} />
      <InfoField label="Probabilidad de Éxito" value={successRate} />
      <InfoField label="Duración del Ciclo" value={`${durationDays} días aprox.`} />

      {/* Sección: Información Económica */}
      <Text style={styles.sectionTitle}>💰 Inversión</Text>

      <InfoField label="Costo Estimado (COP)" value={costCop} />

      {/* Sección: Requisitos */}
      <Text style={styles.sectionTitle}>✅ Requisitos Clínicos</Text>

      <View style={styles.requirementsBox}>
        <Text style={styles.requirementsText}>{requirements}</Text>
      </View>

      {/* Sección: Sedes disponibles */}
      <Text style={styles.sectionTitle}>📍 Sedes FertiVida Disponibles</Text>

      <View style={styles.branchesBox}>
        {branches.split(' · ').map((branch) => (
          <View key={branch} style={styles.branchChip}>
            <Text style={styles.branchChipText}>{branch}</Text>
          </View>
        ))}
      </View>

      {/* Nota informativa */}
      <View style={styles.noteBox}>
        <Text style={styles.noteText}>
          ℹ️ Para agendar una consulta o iniciar este tratamiento, comunícate con FertiVida Colombia
          a través de nuestra línea nacional: 01 8000 FertiVida.
        </Text>
      </View>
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
  backButton: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.surfaceAlt,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.base,
    paddingVertical: SPACING.sm,
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  backButtonPressed: {
    backgroundColor: COLORS.accentDim,
    borderColor: COLORS.accent,
  },
  backButtonText: {
    fontSize: TYPOGRAPHY.size.xs,
    fontWeight: TYPOGRAPHY.weight.bold,
    color: COLORS.accent,
  },
  idBadge: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.accentDim,
    borderRadius: RADIUS.full,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    marginBottom: SPACING.sm,
  },
  idBadgeText: {
    fontSize: TYPOGRAPHY.size.xs,
    fontWeight: TYPOGRAPHY.weight.semibold,
    color: COLORS.accent,
    letterSpacing: 0.5,
  },
  treatmentName: {
    fontSize: TYPOGRAPHY.size.xl,
    fontWeight: TYPOGRAPHY.weight.bold,
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
    lineHeight: TYPOGRAPHY.lineHeight.md,
  },
  descriptionBox: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: SPACING.base,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: SPACING.lg,
  },
  descriptionText: {
    fontSize: TYPOGRAPHY.size.sm,
    color: COLORS.textSecondary,
    lineHeight: TYPOGRAPHY.lineHeight.base,
  },
  sectionTitle: {
    fontSize: TYPOGRAPHY.size.sm,
    fontWeight: TYPOGRAPHY.weight.bold,
    color: COLORS.accent,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: SPACING.sm,
    marginTop: SPACING.xs,
  },
  field: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    padding: SPACING.base,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: SPACING.sm,
  },
  fieldLabel: {
    fontSize: TYPOGRAPHY.size.xs,
    fontWeight: TYPOGRAPHY.weight.semibold,
    color: COLORS.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: SPACING.xs,
  },
  fieldValue: {
    fontSize: TYPOGRAPHY.size.base,
    color: COLORS.textPrimary,
    fontWeight: TYPOGRAPHY.weight.medium,
  },
  requirementsBox: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: SPACING.base,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: SPACING.lg,
  },
  requirementsText: {
    fontSize: TYPOGRAPHY.size.sm,
    color: COLORS.textSecondary,
    lineHeight: TYPOGRAPHY.lineHeight.base,
  },
  branchesBox: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginBottom: SPACING.lg,
  },
  branchChip: {
    backgroundColor: COLORS.infoDim,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.full,
  },
  branchChipText: {
    fontSize: TYPOGRAPHY.size.xs,
    fontWeight: TYPOGRAPHY.weight.semibold,
    color: COLORS.info,
  },
  noteBox: {
    backgroundColor: COLORS.surfaceAlt,
    borderRadius: RADIUS.lg,
    padding: SPACING.base,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  noteText: {
    fontSize: TYPOGRAPHY.size.xs,
    color: COLORS.textMuted,
    lineHeight: TYPOGRAPHY.lineHeight.sm,
  },
});
