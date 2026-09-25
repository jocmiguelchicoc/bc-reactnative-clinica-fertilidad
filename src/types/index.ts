// src/types/index.ts
// Tipos globales del dominio clínico — FertiVida Colombia

export type TreatmentStatus = 'disponible' | 'especializado' | 'avanzado';

export interface FertilityTreatment {
  id: number;
  name: string;
  title: string; // Compatibilidad con vistas de listas
  body: string;  // Compatibilidad con vistas de listas
  description: string;
  doctorName: string;
  specialty: string;
  durationDays: number;
  successRate: number;
  costCop: number;
  userId: number;
  status: TreatmentStatus;
}

// Tipo representativo del ítem del dominio
export type Item = FertilityTreatment;

// Tipo para el estado offline de la lista con discriminante de fuente
export interface ItemsWithSource {
  items: FertilityTreatment[];
  source: 'network' | 'cache';
}
