// src/types/index.ts
// Interfaz del dominio: Tratamiento de Fertilidad — FertiVida Colombia.

// ============================================
// TIPO DE ESTADO DEL TRATAMIENTO
// ============================================
export type TreatmentStatus = 'disponible' | 'especializado' | 'avanzado';

// ============================================
// INTERFACE PRINCIPAL DEL DOMINIO
// ============================================
export interface Item {
  id: string;
  // Nombre del tratamiento (campo obligatorio del starter)
  name: string;
  // Descripción general del procedimiento
  description: string;
  // Especialista principal a cargo del tratamiento
  doctorName: string;
  // Especialidad médica del tratamiento
  specialty: string;
  // Tasa promedio de éxito en Colombia (ej. "72%")
  successRate: string;
  // Duración aproximada del ciclo en días
  durationDays: number;
  // Costo estimado en pesos colombianos
  costCop: string;
  // Requisitos o indicaciones clínicas principales
  requirements: string;
  // Sedes de FertiVida disponibles para este tratamiento
  branches: string;
  // Categoría de complejidad
  status: TreatmentStatus;
}
