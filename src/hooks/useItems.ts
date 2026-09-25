// src/hooks/useItems.ts
// Custom hooks para operaciones CRUD con TanStack Query v5 + Axios para FertiVida Colombia

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  getTreatments,
  getTreatmentById,
  createTreatment,
  updateTreatment,
} from '../services/api';
import type {
  FertilityTreatment,
  CreateTreatmentPayload,
  UpdateTreatmentPayload,
} from '../types';

export const TREATMENTS_QUERY_KEY = ['treatments'] as const;
export const ITEMS_QUERY_KEY = TREATMENTS_QUERY_KEY;

// ─────────────────────────────────────────
// READ — Lista de tratamientos
// ─────────────────────────────────────────

export function useTreatments() {
  return useQuery<FertilityTreatment[], Error>({
    queryKey: TREATMENTS_QUERY_KEY,
    queryFn: getTreatments,
  });
}

// ─────────────────────────────────────────
// READ — Tratamiento individual (para EditScreen)
// ─────────────────────────────────────────

export function useTreatmentById(id: number | string) {
  return useQuery<FertilityTreatment, Error>({
    queryKey: [...TREATMENTS_QUERY_KEY, String(id)],
    queryFn: () => getTreatmentById(id),
    enabled: !!id,
  });
}

// ─────────────────────────────────────────
// CREATE — Mutación para nuevo tratamiento
// ─────────────────────────────────────────

export function useCreateTreatment() {
  const queryClient = useQueryClient();

  return useMutation<FertilityTreatment, Error, CreateTreatmentPayload>({
    mutationFn: createTreatment,
    onSuccess: () => {
      // Invalida la lista para que HomeScreen se actualice automáticamente
      queryClient.invalidateQueries({ queryKey: TREATMENTS_QUERY_KEY });
    },
  });
}

// ─────────────────────────────────────────
// UPDATE — Mutación para edición de tratamiento
// ─────────────────────────────────────────

export function useUpdateTreatment() {
  const queryClient = useQueryClient();

  return useMutation<FertilityTreatment, Error, UpdateTreatmentPayload>({
    mutationFn: updateTreatment,
    onSuccess: (_, variables) => {
      // Invalida la lista y el tratamiento individual
      queryClient.invalidateQueries({ queryKey: TREATMENTS_QUERY_KEY });
      queryClient.invalidateQueries({
        queryKey: [...TREATMENTS_QUERY_KEY, String(variables.id)],
      });
    },
  });
}

// Alias de compatibilidad con el starter oficial
export const useItems = useTreatments;
export const useItemById = useTreatmentById;
export const useCreateItem = useCreateTreatment;
export const useUpdateItem = useUpdateTreatment;
