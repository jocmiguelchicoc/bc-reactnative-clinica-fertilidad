// src/hooks/useTreatments.ts
// Custom Hook TanStack Query v5 para consultar tratamientos.

import { useQuery } from '@tanstack/react-query';
import { getTreatments } from '../services/api';
import type { FertilityTreatment } from '../types';

export function useTreatments() {
  return useQuery<FertilityTreatment[], Error>({
    queryKey: ['treatments'],
    queryFn: getTreatments,
    staleTime: 1000 * 60 * 5, // 5 minutos de tiempo fresh
  });
}
