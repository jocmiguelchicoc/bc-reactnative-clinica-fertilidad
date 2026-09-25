// src/screens/HomeScreen.tsx
// Catálogo de Tratamientos Clínicos FertiVida Colombia con TanStack Query v5
// Permite consultar tratamientos, realizar pull-to-refresh y navegar a CreateScreen y EditScreen.

import React from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../theme';
import { useTreatments } from '../hooks/useItems';
import type { FertilityTreatment } from '../types';
import type { RootStackParamList } from '../navigation/types';

type HomeNavProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;

export function HomeScreen(): React.JSX.Element {
  const navigation = useNavigation<HomeNavProp>();
  const { data, isLoading, isError, isFetching, refetch } = useTreatments();

  if (isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={COLORS.accent} />
        <Text style={styles.loadingText}>Cargando catálogo clínico FertiVida...</Text>
      </View>
    );
  }

  if (isError) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorIcon}>⚠️</Text>
        <Text style={styles.errorText}>No se pudo sincronizar el catálogo de tratamientos</Text>
        <Pressable style={styles.retryBtn} onPress={() => void refetch()}>
          <Text style={styles.retryText}>Reintentar conexión</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        style={styles.list}
        contentContainerStyle={styles.content}
        data={data ?? []}
        keyExtractor={(item) => String(item.id)}
        refreshing={isFetching && !isLoading}
        onRefresh={refetch}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.institutionTitle}>Unidad de Reproducción Asistida</Text>
            <Text style={styles.institutionSubtitle}>
              Selecciona un tratamiento para editar o presiona "+ Nuevo" para agregar
            </Text>
            <View style={styles.badgeRow}>
              <Text style={styles.countBadge}>
                {data?.length ?? 0} Procedimientos Registrados
              </Text>
            </View>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No hay tratamientos registrados en el sistema</Text>
          </View>
        }
        renderItem={({ item }) => (
          <TreatmentCard
            treatment={item}
            onPress={() => navigation.navigate('Edit', { id: item.id, name: item.name })}
          />
        )}
      />
    </View>
  );
}

// ──────────────────────────────────────────────
// Componente de Tarjeta de Tratamiento
// ──────────────────────────────────────────────

interface TreatmentCardProps {
  treatment: FertilityTreatment;
  onPress: () => void;
}

function TreatmentCard({ treatment, onPress }: TreatmentCardProps): React.JSX.Element {
  const formattedCost = new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(treatment.costCop);

  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`Editar tratamiento ${treatment.name}`}
    >
      <View style={styles.cardHeader}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {treatment.name.slice(0, 2).toUpperCase()}
          </Text>
        </View>
        <View style={styles.titleArea}>
          <Text style={styles.treatmentName} numberOfLines={1}>
            {treatment.name}
          </Text>
          <Text style={styles.doctorInfo} numberOfLines={1}>
            👨‍⚕️ {treatment.doctorName} · {treatment.specialty}
          </Text>
        </View>
        <Text style={styles.chevron}>›</Text>
      </View>

      <Text style={styles.description} numberOfLines={2}>
        {treatment.description}
      </Text>

      <View style={styles.cardFooter}>
        <View style={styles.tagsContainer}>
          <View style={styles.tag}>
            <Text style={styles.tagText}>⏱️ {treatment.durationDays} días</Text>
          </View>
          <View style={[styles.tag, styles.tagSuccess]}>
            <Text style={styles.tagSuccessText}>🎯 {treatment.successRate}% éxito</Text>
          </View>
        </View>
        <Text style={styles.priceText}>{formattedCost}</Text>
      </View>
    </Pressable>
  );
}

// ──────────────────────────────────────────────
// ESTILOS
// ──────────────────────────────────────────────

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  list: {
    flex: 1,
  },
  content: {
    padding: SPACING.md,
    gap: SPACING.md,
    paddingBottom: SPACING.xxl,
  },
  header: {
    marginBottom: SPACING.sm,
    paddingHorizontal: SPACING.xs,
  },
  institutionTitle: {
    ...TYPOGRAPHY.h2,
    color: COLORS.accent,
  },
  institutionSubtitle: {
    ...TYPOGRAPHY.caption,
    marginTop: 2,
    color: COLORS.textSecondary,
  },
  badgeRow: {
    marginTop: SPACING.sm,
  },
  countBadge: {
    ...TYPOGRAPHY.label,
    alignSelf: 'flex-start',
    backgroundColor: COLORS.surfaceAlt,
    color: COLORS.textMuted,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
    borderRadius: RADIUS.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.md,
    backgroundColor: COLORS.background,
    padding: SPACING.xl,
  },
  loadingText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
  },
  errorIcon: {
    fontSize: 40,
  },
  errorText: {
    ...TYPOGRAPHY.h3,
    color: COLORS.errorLight,
    textAlign: 'center',
  },
  retryBtn: {
    backgroundColor: COLORS.accent,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.sm + 2,
  },
  retryText: {
    ...TYPOGRAPHY.body,
    fontWeight: '700',
    color: COLORS.background,
  },
  emptyContainer: {
    padding: SPACING.xl,
    alignItems: 'center',
  },
  emptyText: {
    ...TYPOGRAPHY.caption,
    textAlign: 'center',
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.md,
    gap: SPACING.sm,
  },
  cardPressed: {
    borderColor: COLORS.accent,
    backgroundColor: COLORS.surfaceAlt,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.accentDim,
    borderWidth: 1,
    borderColor: COLORS.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    ...TYPOGRAPHY.h3,
    color: COLORS.accent,
    fontWeight: '800',
  },
  titleArea: {
    flex: 1,
  },
  treatmentName: {
    ...TYPOGRAPHY.h3,
    color: COLORS.textPrimary,
  },
  doctorInfo: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  chevron: {
    fontSize: 22,
    color: COLORS.textMuted,
    fontWeight: '300',
  },
  description: {
    ...TYPOGRAPHY.body,
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: SPACING.xs,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderLight,
  },
  tagsContainer: {
    flexDirection: 'row',
    gap: SPACING.xs,
  },
  tag: {
    backgroundColor: COLORS.surfaceAlt,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
    borderRadius: RADIUS.sm,
  },
  tagText: {
    ...TYPOGRAPHY.caption,
    fontSize: 11,
    color: COLORS.textMuted,
  },
  tagSuccess: {
    backgroundColor: COLORS.successDim,
  },
  tagSuccessText: {
    ...TYPOGRAPHY.caption,
    fontSize: 11,
    color: COLORS.success,
    fontWeight: '600',
  },
  priceText: {
    ...TYPOGRAPHY.body,
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.accentLight,
  },
});
