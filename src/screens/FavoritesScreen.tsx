// src/screens/FavoritesScreen.tsx
// Segunda pestaña del Tab Navigator.
// Muestra los tratamientos de mayor demanda y prioridad en FertiVida Colombia.

import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';

import { FAVORITES } from '../data/mockData';
import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../theme';
import type { Item, TreatmentStatus } from '../types';

/**
 * Retorna los colores del badge según la complejidad del tratamiento.
 */
function getStatusStyle(status: TreatmentStatus): { bg: string; text: string; label: string } {
  switch (status) {
    case 'disponible':
      return { bg: COLORS.successDim, text: COLORS.success, label: 'Disponible' };
    case 'especializado':
      return { bg: COLORS.infoDim, text: COLORS.info, label: 'Especializado' };
    case 'avanzado':
      return { bg: COLORS.pinkDim, text: COLORS.pink, label: 'Alta Complejidad' };
    default:
      return { bg: COLORS.accentDim, text: COLORS.accent, label: 'Disponible' };
  }
}

export function FavoritesScreen(): React.JSX.Element {
  function renderFavorite({ item }: { item: Item }): React.JSX.Element {
    const statusStyle = getStatusStyle(item.status);
    return (
      <View style={styles.card}>
        {/* Ícono de favorito y badge de complejidad */}
        <View style={styles.cardHeader}>
          <Text style={styles.heartIcon}>♥</Text>
          <View style={[styles.badge, { backgroundColor: statusStyle.bg }]}>
            <Text style={[styles.badgeText, { color: statusStyle.text }]}>
              {statusStyle.label}
            </Text>
          </View>
        </View>

        {/* Nombre del tratamiento */}
        <Text style={styles.itemName}>{item.name}</Text>

        {/* Descripción breve */}
        <Text style={styles.itemDescription} numberOfLines={2}>
          {item.description}
        </Text>

        {/* Especialista y tasa de éxito */}
        <View style={styles.cardFooter}>
          <Text style={styles.doctorText} numberOfLines={1}>
            👨‍⚕️ {item.doctorName}
          </Text>
          <Text style={styles.successText}>✓ {item.successRate}</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={FAVORITES}
        keyExtractor={(item) => item.id}
        renderItem={renderFavorite}
        contentContainerStyle={styles.list}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No hay tratamientos guardados</Text>
          </View>
        }
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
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
  heartIcon: {
    fontSize: TYPOGRAPHY.size.lg,
    color: COLORS.error,
  },
  badge: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
    borderRadius: RADIUS.full,
  },
  badgeText: {
    fontSize: TYPOGRAPHY.size.xs,
    fontWeight: TYPOGRAPHY.weight.bold,
  },
  itemName: {
    fontSize: TYPOGRAPHY.size.base,
    fontWeight: TYPOGRAPHY.weight.bold,
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
  },
  itemDescription: {
    fontSize: TYPOGRAPHY.size.sm,
    color: COLORS.textSecondary,
    lineHeight: TYPOGRAPHY.lineHeight.sm,
    marginBottom: SPACING.sm,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  doctorText: {
    flex: 1,
    fontSize: TYPOGRAPHY.size.xs,
    color: COLORS.textMuted,
    fontWeight: TYPOGRAPHY.weight.medium,
    marginRight: SPACING.sm,
  },
  successText: {
    fontSize: TYPOGRAPHY.size.xs,
    color: COLORS.success,
    fontWeight: TYPOGRAPHY.weight.bold,
  },
  separator: {
    height: SPACING.sm,
  },
  emptyContainer: {
    paddingTop: SPACING.xxl,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: TYPOGRAPHY.size.base,
    color: COLORS.textMuted,
  },
});
