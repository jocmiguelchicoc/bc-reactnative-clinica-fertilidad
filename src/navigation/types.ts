import type { TreatmentStatus } from '../types';

export type RootTabParamList = {
  // Pestaña Principal: Catálogo de tratamientos de reproducción asistida
  Home: undefined;
  // Pestaña Secundaria: Mi Plan / Tratamientos agendados (desde Zustand store)
  Saved: undefined;
};

export type HomeStackParamList = {
  HomeList: undefined;
  HomeDetail: {
    id: string;
    name: string;
    description: string;
    doctorName: string;
    specialty: string;
    successRate: string;
    durationDays: number;
    costCop: string;
    requirements: string;
    branches: string;
    status: TreatmentStatus;
  };
};
