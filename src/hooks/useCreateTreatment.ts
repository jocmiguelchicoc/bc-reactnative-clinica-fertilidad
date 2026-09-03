// src/hooks/useCreateTreatment.ts
// Custom Hook TanStack Query v5 para crear nuevos tratamientos con invalidación de caché.

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createTreatment } from '../services/api';
import type { CreateTreatmentInput, FertilityTreatment } from '../types';

export function useCreateTreatment() {
  const queryClient = useQueryClient();

  return useMutation<FertilityTreatment, Error, CreateTreatmentInput>({
    mutationFn: createTreatment,
    onSuccess: () => {
      // Invalida la caché de 'treatments' para refrescar la lista automáticamente
      queryClient.invalidateQueries({ queryKey: ['treatments'] });
    },
  });
}
