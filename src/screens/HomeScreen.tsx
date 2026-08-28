// src/screens/HomeScreen.tsx
// Pantalla de Catálogo — Semana 04 Estado Global Zustand.
// Muestra los tratamientos de FertiVida y permite agendarlos/guardarlos en el store.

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

import { TREATMENTS } from '../data/mockData';
import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../theme';
import type { FertilityTreatment, TreatmentStatus } from '../types';
import type { HomeStackParamList } from '../navigation/types';
import { useTreatmentCartStore } from '../stores/treatmentCartStore';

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

  // Selectores optimizados de Zustand Store
  const savedTreatments = useTreatmentCartStore((state) => state.savedTreatments);
  const addTreatment = useTreatmentCartStore((state) => state.addTreatment);
  const removeTreatment = useTreatmentCartStore((state) => state.removeTreatment);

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

  function handleToggleSave(item: FertilityTreatment, isSaved: boolean): void {
    if (isSaved) {
      removeTreatment(item.id);
    } else {
      addTreatment(item);
    }
  }

  function renderItem({ item }: { item: FertilityTreatment }): React.JSX.Element {
    const statusStyle = getStatusStyle(item.status);
    const isSaved = savedTreatments.some((saved) => saved.id === item.id);

    return (
      <Pressable
        style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
        onPress={() => handleItemPress(item)}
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
          <Text style={styles.doctorText} numberOfLines={1}>
            👨‍⚕️ {item.doctorName}
          </Text>
          <Text style={styles.successText}>✓ {item.successRate}</Text>
        </View>

        {/* Botón de acción Zustand Store */}
        <Pressable
          style={[styles.actionBtn, isSaved ? styles.actionBtnRemove : styles.actionBtnAdd]}
          onPress={(e) => {
            e.stopPropagation();
            handleToggleSave(item, isSaved);
          }}
        >
          <Text style={[styles.actionBtnText, isSaved && styles.actionBtnTextRemove]}>
            {isSaved ? '✓ Agendado en Mi Plan' : '+ Agendar Tratamiento'}
          </Text>
        </Pressable>
      </Pressable>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={TREATMENTS}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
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
    marginBottom: SPACING.md,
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
  actionBtn: {
    borderRadius: RADIUS.md,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionBtnAdd: {
    backgroundColor: COLORS.accentDim,
    borderWidth: 1,
    borderColor: COLORS.accent,
  },
  actionBtnRemove: {
    backgroundColor: COLORS.successDim,
    borderWidth: 1,
    borderColor: COLORS.success,
  },
  actionBtnText: {
    fontSize: TYPOGRAPHY.size.xs,
    fontWeight: TYPOGRAPHY.weight.bold,
    color: COLORS.accent,
  },
  actionBtnTextRemove: {
    color: COLORS.success,
  },
  separator: {
    height: SPACING.sm,
  },
});
