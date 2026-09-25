// src/hooks/usePreferences.ts
// Hook de preferencias institucionales almacenadas con MMKV para FertiVida Colombia.
// Utiliza hooks reactivos de MMKV para sincronización en tiempo real sin async/await.

import { useMMKVString, useMMKVBoolean, useMMKVNumber } from 'react-native-mmkv';
import { storage } from '../storage/mmkv';

// ─── Claves institucionales de preferencias ─────────────────────────
export const PREF_KEYS = {
  SORT_ORDER:     'fertivida_sortOrder',
  COMPACT_MODE:   'fertivida_compactMode',
  ITEMS_PER_PAGE: 'fertivida_itemsPerPage',
} as const;

// ─── Tipo de ordenación ─────────────────────────────────────────────
export type SortOrder = 'asc' | 'desc';

// ─── Hook principal de preferencias ─────────────────────────────────
export function usePreferences() {
  const [rawSortOrder, setRawSortOrder] = useMMKVString(PREF_KEYS.SORT_ORDER, storage);
  const [rawCompactMode, setRawCompactMode] = useMMKVBoolean(PREF_KEYS.COMPACT_MODE, storage);
  const [rawItemsPerPage, setRawItemsPerPage] = useMMKVNumber(PREF_KEYS.ITEMS_PER_PAGE, storage);

  // Normalización con valores predeterminados
  const sortOrder: SortOrder = rawSortOrder === 'desc' ? 'desc' : 'asc';
  const compactMode: boolean = rawCompactMode ?? false;
  const itemsPerPage: number = rawItemsPerPage ?? 10;

  return {
    sortOrder,
    setSortOrder: (value: SortOrder) => setRawSortOrder(value),

    compactMode,
    setCompactMode: (value: boolean) => setRawCompactMode(value),

    itemsPerPage,
    setItemsPerPage: (value: number) => setRawItemsPerPage(value),
  };
}
