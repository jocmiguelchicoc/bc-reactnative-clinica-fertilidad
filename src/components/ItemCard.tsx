import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Item, CycleStatus } from '../types';
import { COLORS, TYPOGRAPHY, SPACING, RADIUS, SIZES } from '../theme';

interface ItemCardProps {
  item: Item;
  onPress: (item: Item) => void;
}

/**
 * Retorna las propiedades de color y etiqueta según la fase/estado del ciclo de fertilidad.
 */
function getStatusConfig(status: CycleStatus): { label: string; bg: string; text: string } {
  switch (status) {
    case 'estimulacion':
      return { label: 'Estimulación Ovárica', bg: COLORS.infoDim, text: COLORS.info };
    case 'puncion':
      return { label: 'Punción Folicular', bg: COLORS.warningDim, text: COLORS.warning };
    case 'transferencia':
      return { label: 'Transferencia Embryo', bg: COLORS.accentDim, text: COLORS.accent };
    case 'beta_hcg':
      return { label: 'Beta HCG (Prueba)', bg: COLORS.pinkDim, text: COLORS.pink };
    case 'completado':
      return { label: 'Ciclo Completado', bg: COLORS.successDim, text: COLORS.success };
    default:
      return { label: 'En Proceso', bg: COLORS.accentDim, text: COLORS.accent };
  }
}

/**
 * Componente Tarjeta Reutilizable para los expedientes y ciclos de FertiVida.
 * Aplica estilos dinámicos e independientes con constantes de Theming.
 */
export function ItemCard({ item, onPress }: ItemCardProps): React.JSX.Element {
  const statusConfig = getStatusConfig(item.status);

  return (
    <Pressable
      style={({ pressed }) => [
        styles.card,
        pressed && styles.cardPressed,
      ]}
      onPress={() => onPress(item)}
      accessibilityRole="button"
      accessibilityLabel={`Expediente de ${item.patientName}`}
    >
      {/* Fila Superior: Código del Ciclo y Badge de Estado */}
      <View style={styles.headerRow}>
        <Text style={styles.cycleIdText}>{item.id}</Text>
        <View style={[styles.badge, { backgroundColor: statusConfig.bg }]}>
          <Text style={[styles.badgeText, { color: statusConfig.text }]}>
            {statusConfig.label}
          </Text>
        </View>
      </View>

      {/* Nombre del Paciente */}
      <Text style={styles.patientNameText}>{item.patientName}</Text>

      {/* Documento y Ubicación */}
      <Text style={styles.documentText}>
        {item.patientDocument} • {item.city}
      </Text>

      {/* Separador sutil */}
      <View style={styles.divider} />

      {/* Detalle del Tratamiento */}
      <View style={styles.infoRow}>
        <Text style={styles.infoLabel}>Tratamiento:</Text>
        <Text style={styles.infoValue} numberOfLines={1}>
          {item.treatmentType}
        </Text>
      </View>

      {/* Detalle del Especialista */}
      <View style={styles.infoRow}>
        <Text style={styles.infoLabel}>Especialista:</Text>
        <Text style={styles.infoValue} numberOfLines={1}>
          {item.doctorName}
        </Text>
      </View>

      {/* Detalle de EPS / IPS */}
      <View style={styles.infoRow}>
        <Text style={styles.infoLabel}>Entidad:</Text>
        <Text style={styles.infoValue} numberOfLines={1}>
          {item.epsIps}
        </Text>
      </View>

      {/* Fila Inferior: Tasa de éxito y botón de contacto */}
      <View style={styles.footerRow}>
        <View style={styles.successContainer}>
          <Text style={styles.successLabel}>Probabilidad:</Text>
          <Text style={styles.successValue}>{item.successRate}</Text>
        </View>
        <View style={styles.actionChip}>
          <Text style={styles.actionChipText}>Ver Expediente →</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: SPACING.base,
    marginHorizontal: SPACING.base,
    marginVertical: SPACING.xs,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  cardPressed: {
    backgroundColor: COLORS.surfaceAlt,
    borderColor: COLORS.accent,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.xs,
  },
  cycleIdText: {
    fontSize: TYPOGRAPHY.size.xs,
    fontWeight: TYPOGRAPHY.weight.semibold,
    color: COLORS.textMuted,
    letterSpacing: 0.5,
  },
  badge: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: SIZES.badgePaddingVertical,
    borderRadius: RADIUS.full,
  },
  badgeText: {
    fontSize: TYPOGRAPHY.size.xs,
    fontWeight: TYPOGRAPHY.weight.bold,
  },
  patientNameText: {
    fontSize: TYPOGRAPHY.size.md,
    fontWeight: TYPOGRAPHY.weight.bold,
    color: COLORS.textPrimary,
    marginBottom: SPACING.xxs,
  },
  documentText: {
    fontSize: TYPOGRAPHY.size.sm,
    color: COLORS.textSecondary,
    marginBottom: SPACING.sm,
  },
  divider: {
    height: SIZES.separatorHeight,
    backgroundColor: COLORS.borderLight,
    marginVertical: SPACING.xs,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: SPACING.xs,
  },
  infoLabel: {
    fontSize: TYPOGRAPHY.size.xs,
    fontWeight: TYPOGRAPHY.weight.semibold,
    color: COLORS.textMuted,
    width: SIZES.labelWidth,
  },
  infoValue: {
    flex: 1,
    fontSize: TYPOGRAPHY.size.sm,
    color: COLORS.textPrimary,
    fontWeight: TYPOGRAPHY.weight.medium,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: SPACING.md,
    paddingTop: SPACING.xs,
  },
  successContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  successLabel: {
    fontSize: TYPOGRAPHY.size.xs,
    color: COLORS.textMuted,
    marginRight: SPACING.xs,
  },
  successValue: {
    fontSize: TYPOGRAPHY.size.xs,
    fontWeight: TYPOGRAPHY.weight.bold,
    color: COLORS.success,
  },
  actionChip: {
    backgroundColor: COLORS.accentDim,
    paddingHorizontal: SPACING.md,
    paddingVertical: SIZES.actionChipPaddingVertical,
    borderRadius: RADIUS.md,
  },
  actionChipText: {
    fontSize: TYPOGRAPHY.size.xs,
    fontWeight: TYPOGRAPHY.weight.bold,
    color: COLORS.accent,
  },
});
