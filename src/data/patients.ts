// ============================================
// DATOS MOCK — Clínica de fertilidad
// ============================================
import type { Doctor, Patient, Treatment, TreatmentType } from '../types';

export const DOCTORS: Doctor[] = [
  { id: 'd1', name: 'Dra. Valentina Rojas', specialty: 'Medicina reproductiva' },
  { id: 'd2', name: 'Dr. Andrés Castaño', specialty: 'Ginecología y endocrinología' },
  { id: 'd3', name: 'Dra. Lucía Méndez', specialty: 'Embriología clínica' },
  { id: 'd4', name: 'Dr. Martín Salazar', specialty: 'Andrología' },
];

export const TREATMENTS: Record<TreatmentType, Treatment> = {
  FIV: {
    type: 'FIV',
    label: 'Fecundación in vitro',
    stages: ['Estimulación ovárica', 'Punción folicular', 'Cultivo embrionario', 'Transferencia', 'Espera β-hCG'],
  },
  ICSI: {
    type: 'ICSI',
    label: 'Inyección intracitoplasmática',
    stages: ['Estimulación ovárica', 'Punción folicular', 'Microinyección', 'Transferencia', 'Espera β-hCG'],
  },
  IIU: {
    type: 'IIU',
    label: 'Inseminación intrauterina',
    stages: ['Estimulación ovárica', 'Seguimiento folicular', 'Inseminación', 'Espera β-hCG'],
  },
  Ovodonación: {
    type: 'Ovodonación',
    label: 'Ovodonación',
    stages: ['Preparación endometrial', 'Sincronización con donante', 'Transferencia', 'Espera β-hCG'],
  },
  Criopreservación: {
    type: 'Criopreservación',
    label: 'Preservación de ovocitos',
    stages: ['Estimulación ovárica', 'Punción folicular', 'Vitrificación'],
  },
};

/** Duración típica (días) de cada tratamiento */
const DURATION: Record<TreatmentType, number> = {
  FIV: 30,
  ICSI: 30,
  IIU: 28,
  Ovodonación: 35,
  Criopreservación: 14,
};

const doctor = (id: string): Doctor => DOCTORS.find((d) => d.id === id)!;

export const INITIAL_PATIENTS: Patient[] = [
  { id: 'p1', name: 'Mariana Gómez', age: 34, treatment: TREATMENTS.FIV, doctor: doctor('d1'), cycle: { number: 1, currentDay: 6, totalDays: 30, startDate: '2026-09-18' } },
  { id: 'p2', name: 'Camila Herrera', age: 38, treatment: TREATMENTS.ICSI, doctor: doctor('d3'), cycle: { number: 2, currentDay: 17, totalDays: 30, startDate: '2026-09-07' } },
  { id: 'p3', name: 'Sofía Ramírez', age: 29, treatment: TREATMENTS.IIU, doctor: doctor('d2'), cycle: { number: 1, currentDay: 25, totalDays: 28, startDate: '2026-08-30' } },
  { id: 'p4', name: 'Daniela Torres', age: 42, treatment: TREATMENTS['Ovodonación'], doctor: doctor('d1'), cycle: { number: 1, currentDay: 12, totalDays: 35, startDate: '2026-09-12' } },
  { id: 'p5', name: 'Laura Patiño', age: 32, treatment: TREATMENTS['Criopreservación'], doctor: doctor('d3'), cycle: { number: 1, currentDay: 10, totalDays: 14, startDate: '2026-09-14' } },
  { id: 'p6', name: 'Isabel Cárdenas', age: 36, treatment: TREATMENTS.FIV, doctor: doctor('d2'), cycle: { number: 3, currentDay: 2, totalDays: 30, startDate: '2026-09-22' } },
  { id: 'p7', name: 'Valeria Ospina', age: 31, treatment: TREATMENTS.ICSI, doctor: doctor('d4'), cycle: { number: 1, currentDay: 21, totalDays: 30, startDate: '2026-09-03' } },
];

// ─── Generador de pacientes nuevas (para "Agregar") ──────
const FIRST = ['Paula', 'Natalia', 'Juliana', 'Andrea', 'Carolina', 'Manuela', 'Sara', 'Gabriela', 'Ana María', 'Alejandra'];
const LAST = ['López', 'Restrepo', 'Vargas', 'Moreno', 'Jiménez', 'Castro', 'Rincón', 'Muñoz', 'Quintero', 'Arango'];
const pick = <T,>(arr: readonly T[]): T => arr[Math.floor(Math.random() * arr.length)];

export function createRandomPatient(): Patient {
  const type = pick(Object.keys(TREATMENTS) as TreatmentType[]);
  const today = new Date().toISOString().slice(0, 10);
  return {
    id: `p${Date.now()}`,
    name: `${pick(FIRST)} ${pick(LAST)}`,
    age: 27 + Math.floor(Math.random() * 16),
    treatment: TREATMENTS[type],
    doctor: pick(DOCTORS),
    cycle: { number: 1, currentDay: 1, totalDays: DURATION[type], startDate: today },
  };
}

// ─── Helpers de dominio ──────────────────────────────────
/** Progreso del ciclo entre 0 y 1 */
export function cycleProgress(patient: Patient): number {
  const { currentDay, totalDays } = patient.cycle;
  return Math.min(Math.max(currentDay / totalDays, 0), 1);
}

/** Índice de la etapa actual según el progreso del ciclo */
export function currentStageIndex(patient: Patient): number {
  const stages = patient.treatment.stages;
  const progress = cycleProgress(patient);
  return Math.min(Math.floor(progress * stages.length), stages.length - 1);
}

export function currentStageLabel(patient: Patient): string {
  if (cycleProgress(patient) >= 1) return 'Ciclo completado';
  return patient.treatment.stages[currentStageIndex(patient)];
}
