// src/screens/HomeScreen.tsx
// Pantalla de Catálogo — Semana 05 Networking y TanStack Query v5.

import React from 'react';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../theme';
import type { FertilityTreatment, TreatmentStatus } from '../types';
import type { HomeStackParamList } from '../navigation/types';
import { useTreatments } from '../hooks/useTreatments';

type HomeScreenNavigationProp = NativeStackNavigationProp<
  HomeStackParamList,
  'HomeList'
>;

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

  // Consumo declarativo con TanStack Query v5
  const { data: treatments, isLoading, isError, isFetching, refetch, error } = useTreatments();

  function handleItemPress(item: FertilityTreatment): void {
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
  function renderItem({ item }: { item: FertilityTreatment }): React.JSX.Element {
    const statusStyle = getStatusStyle(item.status);

    return (
      <Pressable
        style={({ pressed }: { pressed: boolean }) => [styles.card, pressed && styles.cardPressed]}
        onPress={() => navigation.navigate('HomeDetail', item)}
      >
        <View style={styles.cardHeader}>
          <Text style={styles.cardId}>{item.id}</Text>
          <View style={[styles.badge, { backgroundColor: statusStyle.bg }]}>
            <Text style={[styles.badgeText, { color: statusStyle.text }]}>
              {statusStyle.label}
            </Text>
          </View>
        </View>

        <Text style={styles.itemName}>{item.name}</Text>
        <Text style={styles.itemDescription} numberOfLines={2}>
          {item.description}
        </Text>

        <View style={styles.cardFooter}>
          <Text style={styles.doctorText} numberOfLines={1}>👨‍⚕️ {item.doctorName}</Text>
          <Text style={styles.costText}>{item.costCop}</Text>
        </View>
      </Pressable>
    );
  }

  // Estado de Carga (Loading State)
  if (isLoading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color={COLORS.accent} />
        <Text style={styles.loadingText}>Cargando catálogo vía TanStack Query...</Text>
      </View>
    );
  }

  // Estado de Error (Error State)
  if (isError) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorIcon}>⚠️</Text>
        <Text style={styles.errorTitle}>Error al consultar la API</Text>
        <Pressable style={styles.retryBtn} onPress={() => refetch()}>
          <Text style={styles.retryBtnText}>Reintentar</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={treatments || []}
        keyExtractor={(item: FertilityTreatment) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        onRefresh={refetch}
        refreshing={isFetching}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Text style={styles.emptyText}>No hay tratamientos registrados en el sistema.</Text>
          </View>
        }
      />

      {/* Botón flotante para registrar nuevo tratamiento (useMutation) */}
      <Pressable
        style={styles.fab}
        onPress={() => navigation.navigate('CreateTreatment')}
      >
        <Text style={styles.fabText}>+ Crear Tratamiento</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  centerContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.xl,
  },
  loadingText: {
    marginTop: SPACING.md,
    color: COLORS.textSecondary,
    fontSize: TYPOGRAPHY.size.sm,
  },
  errorIcon: {
    fontSize: 48,
    marginBottom: SPACING.md,
  },
  errorTitle: {
    fontSize: TYPOGRAPHY.size.lg,
    fontWeight: TYPOGRAPHY.weight.bold,
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
  },
  errorMessage: {
    fontSize: TYPOGRAPHY.size.sm,
    color: COLORS.textMuted,
    textAlign: 'center',
    marginBottom: SPACING.lg,
  },
  retryBtn: {
    backgroundColor: COLORS.accent,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    borderRadius: RADIUS.md,
  },
  retryBtnText: {
    color: COLORS.background,
    fontWeight: TYPOGRAPHY.weight.bold,
    fontSize: TYPOGRAPHY.size.sm,
  },
  list: {
    padding: SPACING.base,
    paddingBottom: 80,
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
  },
  itemDescription: {
    fontSize: TYPOGRAPHY.size.sm,
    color: COLORS.textSecondary,
    marginBottom: SPACING.md,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  doctorText: {
    fontSize: TYPOGRAPHY.size.xs,
    color: COLORS.textMuted,
  },
  costText: {
    fontSize: TYPOGRAPHY.size.xs,
    color: COLORS.success,
    fontWeight: TYPOGRAPHY.weight.bold,
  },
  separator: {
    height: SPACING.sm,
  },
  emptyBox: {
    padding: SPACING.xl,
    alignItems: 'center',
  },
  emptyText: {
    color: COLORS.textMuted,
    fontSize: TYPOGRAPHY.size.sm,
  },
  fab: {
    position: 'absolute',
    bottom: SPACING.lg,
    right: SPACING.lg,
    backgroundColor: COLORS.accent,
    borderRadius: RADIUS.full,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  fabText: {
    color: COLORS.background,
    fontWeight: TYPOGRAPHY.weight.bold,
    fontSize: TYPOGRAPHY.size.sm,
  },
});
