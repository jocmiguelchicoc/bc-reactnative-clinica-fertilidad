// src/screens/SavedScreen.tsx
// Pestaña Mi Plan — Semana 04 Estado Global Zustand.
// Consume directamente el estado global del store (savedTreatments) y sus acciones.

import React from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';

import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../theme';
import type { FertilityTreatment } from '../types';
import { useTreatmentCartStore } from '../stores/treatmentCartStore';

export function SavedScreen(): React.JSX.Element {
  // Selectores optimizados de Zustand Store
  const savedTreatments = useTreatmentCartStore((state) => state.savedTreatments);
  const removeTreatment = useTreatmentCartStore((state) => state.removeTreatment);
  const clearPlan = useTreatmentCartStore((state) => state.clearPlan);

  function renderSavedItem({ item }: { item: FertilityTreatment }): React.JSX.Element {
    return (
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardId}>{item.id}</Text>
          <Pressable
            style={styles.deleteBtn}
            onPress={() => removeTreatment(item.id)}
            accessibilityLabel={`Cancelar agendamiento de ${item.name}`}
          >
            <Text style={styles.deleteBtnText}>✕ Cancelar</Text>
          </Pressable>
        </View>

        <Text style={styles.itemName}>{item.name}</Text>
        <Text style={styles.doctorText}>👨‍⚕️ {item.doctorName} ({item.specialty})</Text>
        <Text style={styles.costText}>💰 {item.costCop}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {savedTreatments.length > 0 ? (
        <>
          <View style={styles.summaryHeader}>
            <Text style={styles.summaryText}>
              Tratamientos en tu Plan: <Text style={styles.counterHighlight}>{savedTreatments.length}</Text>
            </Text>
            <Pressable style={styles.clearBtn} onPress={clearPlan}>
              <Text style={styles.clearBtnText}>Vaciar Plan</Text>
            </Pressable>
          </View>

          <FlatList
            data={savedTreatments}
            keyExtractor={(item) => item.id}
            renderItem={renderSavedItem}
            contentContainerStyle={styles.list}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
            showsVerticalScrollIndicator={false}
          />
        </>
      ) : (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyIcon}>📅</Text>
          <Text style={styles.emptyTitle}>Tu Plan de Tratamientos está vacío</Text>
          <Text style={styles.emptySubtitle}>
            Explora el catálogo principal de FertiVida Colombia y presiona "+ Agendar Tratamiento"
            para incluir procedimientos en tu plan médico.
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  summaryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.base,
    paddingVertical: SPACING.md,
    backgroundColor: COLORS.surface,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  summaryText: {
    fontSize: TYPOGRAPHY.size.sm,
    color: COLORS.textSecondary,
  },
  counterHighlight: {
    color: COLORS.accent,
    fontWeight: TYPOGRAPHY.weight.bold,
  },
  clearBtn: {
    backgroundColor: COLORS.errorDim,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.sm,
  },
  clearBtnText: {
    color: COLORS.error,
    fontSize: TYPOGRAPHY.size.xs,
    fontWeight: TYPOGRAPHY.weight.bold,
  },
  list: {
    padding: SPACING.base,
    paddingBottom: SPACING.xxl,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: SPACING.base,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.xs,
  },
  cardId: {
    fontSize: TYPOGRAPHY.size.xs,
    fontWeight: TYPOGRAPHY.weight.semibold,
    color: COLORS.textMuted,
  },
  deleteBtn: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    backgroundColor: COLORS.errorDim,
    borderRadius: RADIUS.sm,
  },
  deleteBtnText: {
    fontSize: TYPOGRAPHY.size.xs,
    color: COLORS.error,
    fontWeight: TYPOGRAPHY.weight.bold,
  },
  itemName: {
    fontSize: TYPOGRAPHY.size.base,
    fontWeight: TYPOGRAPHY.weight.bold,
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
  },
  doctorText: {
    fontSize: TYPOGRAPHY.size.xs,
    color: COLORS.textSecondary,
    marginBottom: SPACING.xs,
  },
  costText: {
    fontSize: TYPOGRAPHY.size.xs,
    color: COLORS.success,
    fontWeight: TYPOGRAPHY.weight.bold,
  },
  separator: {
    height: SPACING.sm,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SPACING.xxl,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: SPACING.md,
  },
  emptyTitle: {
    fontSize: TYPOGRAPHY.size.lg,
    fontWeight: TYPOGRAPHY.weight.bold,
    color: COLORS.textPrimary,
    marginBottom: SPACING.sm,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: TYPOGRAPHY.size.sm,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: TYPOGRAPHY.lineHeight.base,
  },
});
