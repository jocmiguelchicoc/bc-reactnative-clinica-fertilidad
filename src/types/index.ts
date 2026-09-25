// src/types/index.ts
// Tipos de datos del dominio clínico — FertiVida Colombia

export type TreatmentStatus = 'disponible' | 'especializado' | 'avanzado';

export interface FertilityTreatment {
  id: number;
  name: string;
  doctorName: string;
  specialty: string;
  durationDays: number;
  successRate: number;
  costCop: number;
  description: string;
  status: TreatmentStatus;
}

export type CreateTreatmentPayload = Omit<FertilityTreatment, 'id'>;
export type UpdateTreatmentPayload = FertilityTreatment;

// Alias de compatibilidad con el starter
export type Item = FertilityTreatment;
export type CreateItemPayload = CreateTreatmentPayload;
export type UpdateItemPayload = UpdateTreatmentPayload;
