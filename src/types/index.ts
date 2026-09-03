// src/types/index.ts
// Interfaz del dominio: Tratamiento de Fertilidad — FertiVida Colombia.

export type TreatmentStatus = 'disponible' | 'especializado' | 'avanzado';

export interface FertilityTreatment {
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
}

export interface CreateTreatmentInput {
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
}

// Alias de compatibilidad
export type Item = FertilityTreatment;
