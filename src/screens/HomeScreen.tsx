import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  Pressable,
} from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { useAuthStore } from '../stores/authStore';
import { theme } from '../theme';
import type { FertilityProtocol } from '../types';

// ============================================
// CATÁLOGO DE PROTOCOLOS CLÍNICOS — FertiVida Colombia
// ============================================
const CLINICAL_PROTOCOLS: FertilityProtocol[] = [
  {
    id: 1,
    title: 'Fecundación In Vitro (FIV) + Microinyección ICSI',
    specialty: 'Embriología de Alta Complejidad',
    successRate: 78,
    durationDays: 25,
    costCop: 14500000,
    status: 'alta_complejidad',
    doctor: 'Dra. Sofía Ramírez',
  },
  {
    id: 2,
    title: 'Inseminación Artificial Intrauterina (IAU)',
    specialty: 'Reproducción Asistida Básica',
    successRate: 42,
    durationDays: 14,
    costCop: 4200000,
    status: 'disponible',
    doctor: 'Dr. Carlos Mendoza',
  },
  {
    id: 3,
    title: 'Vitrificación de Ovocitos (Preservación)',
    specialty: 'Criopreservación Celular',
    successRate: 85,
    durationDays: 12,
    costCop: 8900000,
    status: 'especializado',
    doctor: 'Dra. Elena Gómez',
  },
  {
    id: 4,
    title: 'Test Genético Preimplantacional PGT-A',
    specialty: 'Genética Reproductiva',
    successRate: 91,
    durationDays: 30,
    costCop: 6800000,
    status: 'alta_complejidad',
    doctor: 'Dra. Sofía Ramírez',
  },
  {
    id: 5,
    title: 'Test de Receptividad Endometrial (ERA + EMMA)',
    specialty: 'Inmunología Reproductiva',
    successRate: 68,
    durationDays: 18,
    costCop: 5100000,
    status: 'especializado',
    doctor: 'Dr. Andrés Castro',
  },
  {
    id: 6,
    title: 'Microaspiración Epididimaria (MESA / TESE)',
    specialty: 'Andrología Quirúrgica',
    successRate: 60,
    durationDays: 7,
    costCop: 7500000,
    status: 'especializado',
    doctor: 'Dr. Carlos Mendoza',
  },
];

export function HomeScreen(): React.JSX.Element {
  const user = useAuthStore((state) => state.user);
  const [filter, setFilter] = useState<'todos' | 'alta_complejidad' | 'especializado'>('todos');

  // TanStack Query con cache y simulación controlada
  const { data, isLoading } = useQuery<FertilityProtocol[]>({
    queryKey: ['clinical-protocols'],
    queryFn: async () => {
      // Simular tiempo de respuesta de servicio clínico
      await new Promise((resolve) => setTimeout(resolve, 300));
      return CLINICAL_PROTOCOLS;
    },
  });

  const filteredData = (data ?? []).filter((item) => {
    if (filter === 'todos') return true;
    return item.status === filter;
  });

  const formatCop = (val: number) => `$ ${val.toLocaleString('es-CO')} COP`;

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text style={styles.loadingText}>Cargando protocolos clínicos...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Saludo personalizado al profesional de la salud */}
      <View style={styles.header}>
        <View style={styles.badgeRow}>
          <Text style={styles.badge}>Sede Bogotá • FertiVida</Text>
          <Text style={styles.roleTag}>Especialista Activo</Text>
        </View>
        <Text style={styles.greeting}>
          Hola, {user?.firstName ?? user?.username} 👋
        </Text>
        <Text style={styles.subtitle}>
          Catálogo activo de protocolos de fertilidad y tasas de efectividad clínica.
        </Text>

        {/* Filtros rápidos por nivel de complejidad */}
        <View style={styles.filterRow}>
          <Pressable
            style={[styles.filterChip, filter === 'todos' && styles.filterChipActive]}
            onPress={() => setFilter('todos')}
          >
            <Text
              style={[
                styles.filterChipText,
                filter === 'todos' && styles.filterChipTextActive,
              ]}
            >
              Todos ({CLINICAL_PROTOCOLS.length})
            </Text>
          </Pressable>
          <Pressable
            style={[styles.filterChip, filter === 'alta_complejidad' && styles.filterChipActive]}
            onPress={() => setFilter('alta_complejidad')}
          >
            <Text
              style={[
                styles.filterChipText,
                filter === 'alta_complejidad' && styles.filterChipTextActive,
              ]}
            >
              Alta Complejidad
            </Text>
          </Pressable>
          <Pressable
            style={[styles.filterChip, filter === 'especializado' && styles.filterChipActive]}
            onPress={() => setFilter('especializado')}
          >
            <Text
              style={[
                styles.filterChipText,
                filter === 'especializado' && styles.filterChipTextActive,
              ]}
            >
              Especializado
            </Text>
          </Pressable>
        </View>
      </View>

      <FlatList
        data={filteredData}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.protocolBadge}>{item.specialty}</Text>
              <View style={styles.rateBadge}>
                <Text style={styles.rateText}>{item.successRate}% Éxito</Text>
              </View>
            </View>

            <Text style={styles.itemTitle}>{item.title}</Text>

            <View style={styles.metaRow}>
              <Text style={styles.metaItem}>⏱️ {item.durationDays} días ciclo</Text>
              <Text style={styles.metaItem}>👨‍⚕️ {item.doctor}</Text>
            </View>

            <View style={styles.footerRow}>
              <Text style={styles.costLabel}>Arancel estimado:</Text>
              <Text style={styles.costValue}>{formatCop(item.costCop)}</Text>
            </View>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No hay protocolos con el filtro seleccionado</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.colors.background,
    gap: theme.spacing.sm,
  },
  loadingText: {
    color: theme.colors.textSecondary,
    fontSize: theme.fontSize.sm,
  },
  header: {
    padding: theme.spacing.md,
    paddingTop: theme.spacing.lg,
    backgroundColor: theme.colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
    gap: 6,
  },
  badgeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  badge: {
    fontSize: theme.fontSize.xs,
    color: theme.colors.primary,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  roleTag: {
    fontSize: theme.fontSize.xs,
    color: theme.colors.success,
    fontWeight: '600',
  },
  greeting: {
    fontSize: theme.fontSize.xl,
    fontWeight: '700',
    color: theme.colors.text,
  },
  subtitle: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textSecondary,
    lineHeight: 18,
  },
  filterRow: {
    flexDirection: 'row',
    gap: theme.spacing.xs,
    marginTop: theme.spacing.xs,
  },
  filterChip: {
    backgroundColor: theme.colors.surfaceHover,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: theme.radius.full,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  filterChipActive: {
    backgroundColor: 'rgba(56, 189, 248, 0.2)',
    borderColor: theme.colors.primary,
  },
  filterChipText: {
    fontSize: theme.fontSize.xs,
    color: theme.colors.textSecondary,
    fontWeight: '500',
  },
  filterChipTextActive: {
    color: theme.colors.primary,
    fontWeight: '700',
  },
  list: {
    padding: theme.spacing.md,
    gap: theme.spacing.md,
  },
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.md,
    gap: theme.spacing.xs,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  protocolBadge: {
    fontSize: theme.fontSize.xs,
    color: theme.colors.textSecondary,
    textTransform: 'uppercase',
    fontWeight: '600',
  },
  rateBadge: {
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: theme.radius.sm,
    borderWidth: 1,
    borderColor: theme.colors.success,
  },
  rateText: {
    fontSize: theme.fontSize.xs,
    color: theme.colors.success,
    fontWeight: '700',
  },
  itemTitle: {
    fontSize: theme.fontSize.md,
    fontWeight: '700',
    color: theme.colors.text,
    lineHeight: 22,
  },
  metaRow: {
    flexDirection: 'row',
    gap: theme.spacing.md,
    marginVertical: 4,
  },
  metaItem: {
    fontSize: theme.fontSize.xs,
    color: theme.colors.textMuted,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
    paddingTop: 8,
    marginTop: 4,
  },
  costLabel: {
    fontSize: theme.fontSize.xs,
    color: theme.colors.textSecondary,
  },
  costValue: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.primary,
    fontWeight: '700',
  },
  emptyText: {
    color: theme.colors.textMuted,
    textAlign: 'center',
    marginTop: theme.spacing.xl,
  },
});
