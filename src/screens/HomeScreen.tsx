import React, { useState, useMemo, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  StyleSheet,
  Platform,
  Keyboard,
  KeyboardAvoidingView,
  TouchableWithoutFeedback,
  ListRenderItem,
  Pressable,
  Alert,
} from 'react-native';
import { Item } from '../types';
import { ITEMS } from '../data/mockData';
import { ItemCard } from '../components/ItemCard';
import { COLORS, TYPOGRAPHY, SPACING, RADIUS, SIZES } from '../theme';

export function HomeScreen(): React.JSX.Element {
  // ============================================
  // ESTADO DE BÚSQUEDA
  // ============================================
  const [query, setQuery] = useState<string>('');

  // ============================================
  // FILTRADO CON useMemo
  // Filtra de forma eficiente por Paciente, Médico, Tratamiento, Ciudad o EPS
  // ============================================
  const filteredItems = useMemo(() => {
    const cleanQuery = query.trim().toLowerCase();
    if (!cleanQuery) {
      return ITEMS;
    }
    return ITEMS.filter((item) => {
      return (
        item.patientName.toLowerCase().includes(cleanQuery) ||
        item.doctorName.toLowerCase().includes(cleanQuery) ||
        item.treatmentType.toLowerCase().includes(cleanQuery) ||
        item.city.toLowerCase().includes(cleanQuery) ||
        item.epsIps.toLowerCase().includes(cleanQuery) ||
        item.id.toLowerCase().includes(cleanQuery)
      );
    });
  }, [query]);

  // ============================================
  // MANEJADOR DE SELECCIÓN DE TARJETA
  // ============================================
  const handleItemPress = useCallback((item: Item) => {
    Alert.alert(
      `Expediente: ${item.id}`,
      `Paciente: ${item.patientName}\nDocumento: ${item.patientDocument}\nMédico: ${item.doctorName}\nTratamiento: ${item.treatmentType}\nFase: ${item.cyclePhase}\nEntidad: ${item.epsIps}\nTeléfono: ${item.contactPhone}`,
      [{ text: 'Cerrar', style: 'default' }]
    );
  }, []);

  // ============================================
  // EMPTY STATE (Componente de Lista Vacía con useCallback)
  // ============================================
  const renderEmpty = useCallback(() => {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyIcon}>🔍</Text>
        <Text style={styles.emptyText}>Sin resultados para "{query}"</Text>
        <Text style={styles.emptySubText}>
          Intenta buscando por nombre del paciente, especialista, tratamiento o ciudad.
        </Text>
        {query.length > 0 && (
          <Pressable style={styles.clearSearchBtn} onPress={() => setQuery('')}>
            <Text style={styles.clearSearchBtnText}>Limpiar Búsqueda</Text>
          </Pressable>
        )}
      </View>
    );
  }, [query]);

  // ============================================
  // RENDER ITEM (Optimizado con useCallback)
  // ============================================
  const renderItem: ListRenderItem<Item> = useCallback(
    ({ item }) => <ItemCard item={item} onPress={handleItemPress} />,
    [handleItemPress]
  );

  // ============================================
  // SEPARADOR DE LISTA
  // ============================================
  const renderSeparator = useCallback(() => {
    return <View style={styles.separator} />;
  }, []);

  return (
    <KeyboardAvoidingView
      style={styles.kvContainer}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.inner}>
          {/* Header Institucional */}
          <View style={styles.header}>
            <View style={styles.headerBadge}>
              <Text style={styles.headerBadgeText}>SEMANA 02 • LISTAS Y BÚSQUEDA</Text>
            </View>
            <Text style={styles.headerTitle}>FertiVida Colombia 🏥</Text>
            <Text style={styles.headerSubtitle}>
              Gestión y Búsqueda en Tiempo Real de Expedientes de Fertilidad
            </Text>
          </View>

          {/* Campo de Entrada de Búsqueda */}
          <View style={styles.searchContainer}>
            <View style={styles.inputWrapper}>
              <Text style={styles.searchIcon}>🔎</Text>
              <TextInput
                style={styles.searchInput}
                placeholder="Buscar por paciente, médico, tratamiento..."
                placeholderTextColor={COLORS.textMuted}
                value={query}
                onChangeText={setQuery}
                keyboardType="default"
                returnKeyType="search"
                clearButtonMode="while-editing"
                autoCapitalize="none"
                autoCorrect={false}
              />
              {query.length > 0 && (
                <Pressable onPress={() => setQuery('')} style={styles.clearIconContainer}>
                  <Text style={styles.clearIconText}>✕</Text>
                </Pressable>
              )}
            </View>
            <Text style={styles.resultCounterText}>
              Mostrando <Text style={styles.counterHighlight}>{filteredItems.length}</Text> de{' '}
              {ITEMS.length} expedientes
            </Text>
          </View>

          {/* Lista Virtualizada Filtrable con FlatList */}
          <FlatList
            data={filteredItems}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
            ListEmptyComponent={renderEmpty}
            ItemSeparatorComponent={renderSeparator}
            contentContainerStyle={styles.listContent}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          />
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  kvContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  inner: {
    flex: 1,
  },
  header: {
    paddingHorizontal: SPACING.base,
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.md,
    backgroundColor: COLORS.surface,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  headerBadge: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.surfaceAlt,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SIZES.badgePaddingVertical,
    borderRadius: RADIUS.sm,
    marginBottom: SPACING.xs,
  },
  headerBadgeText: {
    color: COLORS.accent,
    fontSize: TYPOGRAPHY.size.xs,
    fontWeight: TYPOGRAPHY.weight.bold,
  },
  headerTitle: {
    fontSize: TYPOGRAPHY.size.xl,
    fontWeight: TYPOGRAPHY.weight.bold,
    color: COLORS.textPrimary,
  },
  headerSubtitle: {
    fontSize: TYPOGRAPHY.size.sm,
    color: COLORS.textSecondary,
    marginTop: SPACING.xxs,
  },
  searchContainer: {
    paddingHorizontal: SPACING.base,
    paddingVertical: SPACING.md,
    backgroundColor: COLORS.background,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.lg,
    paddingHorizontal: SPACING.md,
  },
  searchIcon: {
    fontSize: TYPOGRAPHY.size.base,
    marginRight: SPACING.sm,
  },
  searchInput: {
    flex: 1,
    height: SIZES.inputHeight,
    color: COLORS.textPrimary,
    fontSize: TYPOGRAPHY.size.base,
  },
  clearIconContainer: {
    padding: SPACING.xs,
  },
  clearIconText: {
    color: COLORS.textMuted,
    fontSize: SIZES.clearIconSize,
    fontWeight: TYPOGRAPHY.weight.bold,
  },
  resultCounterText: {
    fontSize: TYPOGRAPHY.size.xs,
    color: COLORS.textMuted,
    marginTop: SPACING.sm,
    marginLeft: SPACING.xs,
  },
  counterHighlight: {
    color: COLORS.accent,
    fontWeight: TYPOGRAPHY.weight.bold,
  },
  listContent: {
    paddingTop: SPACING.sm,
    paddingBottom: SPACING.xxl,
    flexGrow: 1,
  },
  separator: {
    height: SIZES.separatorHeight,
    marginHorizontal: SPACING.base,
    backgroundColor: COLORS.borderLight,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: SPACING.huge,
    paddingHorizontal: SPACING.xxl,
  },
  emptyIcon: {
    fontSize: TYPOGRAPHY.size.icon,
    marginBottom: SPACING.sm,
  },
  emptyText: {
    fontSize: TYPOGRAPHY.size.md,
    fontWeight: TYPOGRAPHY.weight.bold,
    color: COLORS.textPrimary,
    textAlign: 'center',
    marginBottom: SPACING.xs,
  },
  emptySubText: {
    fontSize: TYPOGRAPHY.size.sm,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: TYPOGRAPHY.lineHeight.base,
    marginBottom: SPACING.base,
  },
  clearSearchBtn: {
    backgroundColor: COLORS.accentDim,
    paddingHorizontal: SPACING.base,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.md,
  },
  clearSearchBtnText: {
    color: COLORS.accent,
    fontSize: TYPOGRAPHY.size.sm,
    fontWeight: TYPOGRAPHY.weight.bold,
  },
});
