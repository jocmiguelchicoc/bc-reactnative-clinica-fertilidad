// ============================================
// TYPES — Semana 02
// Interfaz para expedientes y ciclos de la Clínica de Fertilidad (FertiVida)
// ============================================

export type CycleStatus = 'estimulacion' | 'puncion' | 'transferencia' | 'beta_hcg' | 'completado';

export interface Item {
  id: string;
  name: string; // Nombre del Paciente o Identificador del Ciclo
  patientName: string;
  patientDocument: string;
  doctorName: string;
  specialty: string;
  treatmentType: string;
  cyclePhase: string;
  status: CycleStatus;
  epsIps: string;
  city: string;
  startDate: string;
  successRate: string;
  contactPhone: string;
}
