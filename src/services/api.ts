// src/services/api.ts
// Instancia de Axios y API Client para FertiVida Colombia.
// Conecta con el servicio REST de práctica (JSONPlaceholder) transformando datos hacia el dominio clínico.

import axios from 'axios';
import type { FertilityTreatment, CreateTreatmentPayload, UpdateTreatmentPayload, TreatmentStatus } from '../types';

export const apiClient = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

interface JsonPlaceholderPost {
  userId?: number;
  id: number;
  title: string;
  body: string;
}

// Catálogo clínico de tratamientos de referencia FertiVida
const FERTILITY_CATALOG: Array<{
  name: string;
  doctorName: string;
  specialty: string;
  durationDays: number;
  successRate: number;
  costCop: number;
  description: string;
  status: TreatmentStatus;
}> = [
  {
    name: 'Fecundación In Vitro (FIV + ICSI)',
    doctorName: 'Dr. Alejandro Restrepo',
    specialty: 'Embriólogo Reproductivo',
    durationDays: 28,
    successRate: 72,
    costCop: 14500000,
    description: 'Protocolo de alta complejidad con estimulación controlada, aspiración folicular y microinyección intracitoplasmática.',
    status: 'avanzado',
  },
  {
    name: 'Inseminación Intrauterina (IAU)',
    doctorName: 'Dra. Camila Osorio',
    specialty: 'Gineco-Obstetra Reproductiva',
    durationDays: 14,
    successRate: 34,
    costCop: 2800000,
    description: 'Capacitación espermática en laboratorio y depósito intrauterino sincronizado con ovulación.',
    status: 'disponible',
  },
  {
    name: 'Criopreservación de Oocitos (Vitrificación)',
    doctorName: 'Dra. Sofía Ramírez',
    specialty: 'Genetista Reproductiva',
    durationDays: 15,
    successRate: 94,
    costCop: 9200000,
    description: 'Congelación ultrarrápida a -196 °C en nitrógeno líquido para preservación de la fertilidad futura.',
    status: 'especializado',
  },
  {
    name: 'Diagnóstico Genético Preimplantacional (PGT-A)',
    doctorName: 'Dra. Sofía Ramírez',
    specialty: 'Genetista Reproductiva',
    durationDays: 32,
    successRate: 88,
    costCop: 18500000,
    description: 'Biopsia de trofoectodermo en blastocisto día 5 para secuenciación cromosómica completa.',
    status: 'avanzado',
  },
  {
    name: 'Método ROPA (Maternidad Compartida)',
    doctorName: 'Dr. Alejandro Restrepo',
    specialty: 'Embriólogo Reproductivo',
    durationDays: 30,
    successRate: 76,
    costCop: 15800000,
    description: 'Tratamiento para parejas femeninas: una paciente aporta los ovocitos y la otra gesta el embrión.',
    status: 'avanzado',
  },
  {
    name: 'Maduración In Vitro de Oocitos (MIV)',
    doctorName: 'Dra. Camila Osorio',
    specialty: 'Gineco-Obstetra Reproductiva',
    durationDays: 12,
    successRate: 46,
    costCop: 10400000,
    description: 'Maduración celular en medio de cultivo para pacientes con riesgo de síndrome de hiperestimulación.',
    status: 'especializado',
  },
];

/**
 * Consulta la lista de tratamientos de fertilidad (GET /posts)
 */
export async function getTreatments(): Promise<FertilityTreatment[]> {
  const response = await apiClient.get<JsonPlaceholderPost[]>('/posts?_limit=8');

  return response.data.map((post, index) => {
    const defaultData = FERTILITY_CATALOG[index % FERTILITY_CATALOG.length];
    return {
      id: post.id,
      name: defaultData.name,
      doctorName: defaultData.doctorName,
      specialty: defaultData.specialty,
      durationDays: defaultData.durationDays,
      successRate: defaultData.successRate,
      costCop: defaultData.costCop,
      description: post.body ? `${defaultData.description}` : defaultData.description,
      status: defaultData.status,
    };
  });
}

/**
 * Obtiene un tratamiento individual por su ID para rellenar EditScreen (GET /posts/:id)
 */
export async function getTreatmentById(id: number | string): Promise<FertilityTreatment> {
  const numericId = Number(id) || 1;
  const safeId = numericId > 0 && numericId <= 100 ? numericId : 1;
  const response = await apiClient.get<JsonPlaceholderPost>(`/posts/${safeId}`);
  const post = response.data;
  const index = (post.id - 1) % FERTILITY_CATALOG.length;
  const defaultData = FERTILITY_CATALOG[index >= 0 ? index : 0];

  return {
    id: post.id,
    name: defaultData.name,
    doctorName: defaultData.doctorName,
    specialty: defaultData.specialty,
    durationDays: defaultData.durationDays,
    successRate: defaultData.successRate,
    costCop: defaultData.costCop,
    description: post.body ? `${defaultData.description}` : defaultData.description,
    status: defaultData.status,
  };
}

/**
 * Registra un nuevo tratamiento de fertilidad (POST /posts)
 */
export async function createTreatment(payload: CreateTreatmentPayload): Promise<FertilityTreatment> {
  const response = await apiClient.post<JsonPlaceholderPost>('/posts', {
    title: payload.name,
    body: payload.description,
    userId: 1,
  });

  return {
    id: response.data.id || Math.floor(Math.random() * 800 + 100),
    name: payload.name,
    doctorName: payload.doctorName,
    specialty: payload.specialty,
    durationDays: payload.durationDays,
    successRate: payload.successRate,
    costCop: payload.costCop,
    description: payload.description,
    status: payload.status || 'especializado',
  };
}

/**
 * Actualiza un tratamiento existente (PUT /posts/:id)
 */
export async function updateTreatment(payload: UpdateTreatmentPayload): Promise<FertilityTreatment> {
  const safeId = payload.id <= 100 ? payload.id : 1;
  await apiClient.put<JsonPlaceholderPost>(`/posts/${safeId}`, {
    id: safeId,
    title: payload.name,
    body: payload.description,
    userId: 1,
  });

  return {
    id: payload.id,
    name: payload.name,
    doctorName: payload.doctorName,
    specialty: payload.specialty,
    durationDays: payload.durationDays,
    successRate: payload.successRate,
    costCop: payload.costCop,
    description: payload.description,
    status: payload.status,
  };
}
