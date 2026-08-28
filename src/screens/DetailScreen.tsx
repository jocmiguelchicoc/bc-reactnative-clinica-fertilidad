// src/screens/DetailScreen.tsx
// Pantalla de Detalle — Semana 04 Estado Global Zustand.
// Muestra la ficha clínica y permite modificar el estado del store Zustand directamente.

import React from 'react';
import type { NativeStackRouteProp } from '@react-navigation/native-stack';
import { useRoute } from '@react-navigation/native';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../theme';
import type { HomeStackParamList } from '../navigation/types';
import type { FertilityTreatment } from '../types';
import { useTreatmentCartStore } from '../stores/treatmentCartStore';

type DetailScreenRouteProp = NativeStackRouteProp<HomeStackParamList, 'HomeDetail'>;

function InfoField({ label, value }: { label: string; value: string }): React.JSX.Element {
  return (
    <View style={styles.field}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <Text style={styles.fieldValue}>{value}</Text>
    </View>
  );
}

export function DetailScreen(): React.JSX.Element {
  const route = useRoute<DetailScreenRouteProp>();
  const params = route.params;

  // Selectores optimizados de Zustand Store
  const savedTreatments = useTreatmentCartStore((state) => state.savedTreatments);
  const addTreatment = useTreatmentCartStore((state) => state.addTreatment);
  const removeTreatment = useTreatmentCartStore((state) => state.removeTreatment);

  const isSaved = savedTreatments.some((saved) => saved.id === params.id);

  function handleToggleSave(): void {
    if (isSaved) {
      removeTreatment(params.id);
    } else {
      const treatmentItem: FertilityTreatment = {
        id: params.id,
        name: params.name,
        description: params.description,
        doctorName: params.doctorName,
        specialty: params.specialty,
        successRate: params.successRate,
        durationDays: params.durationDays,
        costCop: params.costCop,
        requirements: params.requirements,
        branches: params.branches,
        status: params.status,
      };
      addTreatment(treatmentItem);
    }
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.idBadge}>
        <Text style={styles.idBadgeText}>{params.id}</Text>
      </View>

      <Text style={styles.treatmentName}>{params.name}</Text>

      {/* Botón Principal del Store Zustand */}
      <Pressable
        style={[styles.mainActionBtn, isSaved ? styles.mainActionBtnRemove : styles.mainActionBtnAdd]}
        onPress={handleToggleSave}
      >
        <Text style={[styles.mainActionBtnText, isSaved && styles.mainActionBtnTextRemove]}>
          {isSaved ? '✓ Agendado en Mi Plan (Cancelar)' : '+ Agendar Tratamiento en Mi Plan'}
        </Text>
      </Pressable>

      <View style={styles.descriptionBox}>
        <Text style={styles.descriptionText}>{params.description}</Text>
      </View>

      <Text style={styles.sectionTitle}>📋 Información Clínica</Text>
      <InfoField label="Especialista" value={params.doctorName} />
      <InfoField label="Especialidad" value={params.specialty} />
      <InfoField label="Probabilidad de Éxito" value={params.successRate} />
      <InfoField label="Duración del Ciclo" value={`${params.durationDays} días aprox.`} />

      <Text style={styles.sectionTitle}>💰 Inversión</Text>
      <InfoField label="Costo Estimado (COP)" value={params.costCop} />

      <Text style={styles.sectionTitle}>✅ Requisitos Clínicos</Text>
      <View style={styles.requirementsBox}>
        <Text style={styles.requirementsText}>{params.requirements}</Text>
      </View>

      <Text style={styles.sectionTitle}>📍 Sedes FertiVida Disponibles</Text>
      <View style={styles.branchesBox}>
        {params.branches.split(' · ').map((branch) => (
          <View key={branch} style={styles.branchChip}>
            <Text style={styles.branchChipText}>{branch}</Text>
          </View>
        ))}
      </View>

      <View style={styles.noteBox}>
        <Text style={styles.noteText}>
          ℹ️ Al agendar en Mi Plan, el equipo médico de FertiVida Colombia se pondrá en contacto
          para la consulta previa.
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
  },
  mainActionBtn: {
    borderRadius: RADIUS.lg,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.base,
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  mainActionBtnAdd: {
    backgroundColor: COLORS.accent,
  },
  mainActionBtnRemove: {
    backgroundColor: COLORS.surfaceAlt,
    borderWidth: 1,
    borderColor: COLORS.error,
  },
  mainActionBtnText: {
    fontSize: TYPOGRAPHY.size.base,
    fontWeight: TYPOGRAPHY.weight.bold,
    color: COLORS.background,
  },
  mainActionBtnTextRemove: {
    color: COLORS.error,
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
