// src/screens/HomeScreen.tsx
// Pantalla de lista — muestra el catálogo de tratamientos de fertilidad.
// Al presionar un tratamiento navega al DetailScreen pasando todos los params.

import React from 'react';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { ITEMS } from '../data/mockData';
import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../theme';
import type { Item, TreatmentStatus } from '../types';
import type { HomeStackParamList } from '../navigation/types';

// Tipo del navigation hook para este Stack
type HomeScreenNavigationProp = NativeStackNavigationProp<
  HomeStackParamList,
  'HomeList'
>;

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

export function HomeScreen(): React.JSX.Element {
  const navigation = useNavigation<HomeScreenNavigationProp>();

  /**
   * Navega al DetailScreen pasando todos los datos del tratamiento.
   */
  function handleItemPress(item: Item): void {
    navigation.navigate('HomeDetail', {
      id: item.id,
      name: item.name,
      description: item.description,
      doctorName: item.doctorName,
      specialty: item.specialty,
      successRate: item.successRate,
      durationDays: item.durationDays,
      costCop: item.costCop,
      requirements: item.requirements,
      branches: item.branches,
      status: item.status,
    });
  }

  /**
   * Renderiza cada tarjeta de tratamiento en la lista.
   */
  function renderItem({ item }: { item: Item }): React.JSX.Element {
    const statusStyle = getStatusStyle(item.status);
    return (
      <Pressable
        style={({ pressed }) => [
          styles.card,
          pressed && styles.cardPressed,
        ]}
        onPress={() => handleItemPress(item)}
        testID={`item-${item.id}`}
        accessibilityRole="button"
        accessibilityLabel={`Tratamiento: ${item.name}`}
      >
        {/* Fila superior: ID y badge de complejidad */}
        <View style={styles.cardHeader}>
          <Text style={styles.cardId}>{item.id}</Text>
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

        {/* Chevron */}
        <Text style={styles.chevron}>{'›'}</Text>
      </Pressable>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={ITEMS}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No hay tratamientos disponibles</Text>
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
  cardPressed: {
    backgroundColor: COLORS.surfaceAlt,
    borderColor: COLORS.accent,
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
    letterSpacing: 0.5,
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
    fontSize: TYPOGRAPHY.size.md,
    fontWeight: TYPOGRAPHY.weight.bold,
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
    paddingRight: SPACING.lg,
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
  chevron: {
    position: 'absolute',
    right: SPACING.base,
    top: SPACING.base,
    fontSize: TYPOGRAPHY.size.xl,
    color: COLORS.textMuted,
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
