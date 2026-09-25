// ============================================
// PATIENTS STORE — Estado de pacientes en tratamiento
// ============================================
import { create } from 'zustand';
import type { Patient } from '../types';
import { INITIAL_PATIENTS, createRandomPatient } from '../data/patients';

interface PatientsState {
  patients: Patient[];
  isLoading: boolean;
  hasLoaded: boolean;

  /** Simula la carga desde la API de la clínica */
  fetchPatients: () => Promise<void>;
  /** Registra una paciente nueva (día 1 de su ciclo) y la devuelve */
  addPatient: () => Patient;
  /** Da de alta / elimina a una paciente de la lista activa */
  removePatient: (id: string) => void;
  /** Avanza un día en el ciclo de la paciente */
  advanceCycleDay: (id: string) => void;
}

export const usePatientsStore = create<PatientsState>()((set, get) => ({
  patients: [],
  isLoading: false,
  hasLoaded: false,

  fetchPatients: async () => {
    if (get().hasLoaded || get().isLoading) return;
    set({ isLoading: true });
    await new Promise((resolve) => setTimeout(resolve, 600));
    set({ patients: INITIAL_PATIENTS, isLoading: false, hasLoaded: true });
  },

  addPatient: () => {
    const patient = createRandomPatient();
    set((state) => ({ patients: [patient, ...state.patients] }));
    return patient;
  },

  removePatient: (id) =>
    set((state) => ({ patients: state.patients.filter((p) => p.id !== id) })),

  advanceCycleDay: (id) =>
    set((state) => ({
      patients: state.patients.map((p) =>
        p.id === id && p.cycle.currentDay < p.cycle.totalDays
          ? { ...p, cycle: { ...p.cycle, currentDay: p.cycle.currentDay + 1 } }
          : p,
      ),
    })),
}));
