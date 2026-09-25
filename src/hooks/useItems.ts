// src/hooks/useItems.ts
// TanStack Query hooks con caché offline implementado con AsyncStorage para FertiVida Colombia.
// Cumple con el patrón offline-first requerido para la Semana 07.

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createItem, fetchItemById, fetchItems, updateItem } from '../services/api';
import type { FertilityTreatment, ItemsWithSource } from '../types';

// ─── Claves de TanStack Query ────────────────────────────────────────────────
export const ITEMS_QUERY_KEY = ['treatments'] as const;

// ─── Clave institucional de AsyncStorage para caché offline ──────────────────
export const CACHE_KEY = '@fertivida_treatments_cache';

// ─── useItems — Consulta con caché offline y discriminante de fuente ─────────
export function useItems() {
  return useQuery<ItemsWithSource, Error>({
    queryKey: ITEMS_QUERY_KEY,
    queryFn: async (): Promise<ItemsWithSource> => {
      try {
        // 1. Intento de consulta en red
        const data = await fetchItems();
        // 2. Si la respuesta es exitosa, se respalda inmediatamente en AsyncStorage
        await AsyncStorage.setItem(CACHE_KEY, JSON.stringify(data));
        return { items: data, source: 'network' };
      } catch {
        // 3. Si ocurre error de red, recuperación de respaldo offline desde AsyncStorage
        const cached = await AsyncStorage.getItem(CACHE_KEY);
        if (cached) {
          try {
            const parsed = JSON.parse(cached) as FertilityTreatment[];
            return { items: parsed, source: 'cache' };
          } catch {
            // Error al parsear caché corrupto
          }
        }
        throw new Error('Sin conexión a la red y sin respaldo local disponible.');
      }
    },
    staleTime: 1000 * 60 * 5, // 5 minutos de validez en memoria
  });
}

// ─── useItemById — Consulta individual ───────────────────────────────────────
export function useItemById(id: number | string | undefined) {
  return useQuery<FertilityTreatment, Error>({
    queryKey: [...ITEMS_QUERY_KEY, String(id)],
    queryFn: () => fetchItemById(id!),
    enabled: id !== undefined,
  });
}

// ─── useCreateItem — Mutación para nuevo tratamiento ────────────────────────
export function useCreateItem() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: Omit<FertilityTreatment, 'id'>) => createItem(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ITEMS_QUERY_KEY });
    },
  });
}

// ─── useUpdateItem — Mutación para editar tratamiento ────────────────────────
export function useUpdateItem() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, ...payload }: { id: number | string } & Partial<Omit<FertilityTreatment, 'id'>>) =>
      updateItem(id, payload),
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: ITEMS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: [...ITEMS_QUERY_KEY, String(variables.id)] });
    },
  });
}

// Alias institucionales
export const useTreatments = useItems;
export const useTreatmentById = useItemById;
export const useCreateTreatment = useCreateItem;
export const useUpdateTreatment = useUpdateItem;
