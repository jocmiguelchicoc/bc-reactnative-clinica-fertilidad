// src/stores/treatmentCartStore.ts
// Store Global Zustand — FertiVida Colombia
// Gestiona el plan de tratamientos agendados / guardados con persistencia AsyncStorage.

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { FertilityTreatment } from '../types';

export interface TreatmentCartState {
  // Estado: Lista de tratamientos agendados / guardados en el plan de reproducción
  savedTreatments: FertilityTreatment[];

  // Acciones
  addTreatment: (treatment: FertilityTreatment) => void;
  removeTreatment: (treatmentId: string) => void;
  clearPlan: () => void;
  isTreatmentSaved: (treatmentId: string) => boolean;
}

export const useTreatmentCartStore = create<TreatmentCartState>()(
  persist(
    (set, get) => ({
      savedTreatments: [],

      /**
       * Agrega un tratamiento al plan de la paciente si no está agendado previamente.
       */
      addTreatment: (treatment) => {
        const { savedTreatments } = get();
        const exists = savedTreatments.some((item) => item.id === treatment.id);
        if (!exists) {
          set({ savedTreatments: [...savedTreatments, treatment] });
        }
      },

      /**
       * Elimina un tratamiento del plan de la paciente por su ID.
       */
      removeTreatment: (treatmentId) => {
        set((state) => ({
          savedTreatments: state.savedTreatments.filter((item) => item.id !== treatmentId),
        }));
      },

      /**
       * Vacía completamente el plan de tratamientos agendados.
       */
      clearPlan: () => {
        set({ savedTreatments: [] });
      },

      /**
       * Retorna true si un tratamiento ya forma parte del plan agendado.
       */
      isTreatmentSaved: (treatmentId) => {
        return get().savedTreatments.some((item) => item.id === treatmentId);
      },
    }),
    {
      name: 'fertivida-saved-plan-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
