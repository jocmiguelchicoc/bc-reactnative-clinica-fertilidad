// src/services/api.ts
// Instancia de Axios y API Client para FertiVida Colombia — Semana 07.

import axios from 'axios';
import type { FertilityTreatment, TreatmentStatus } from '../types';

export const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 8000,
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
    description: 'Protocolo de alta complejidad con estimulación ovárica controlada y microinyección intracitoplasmática.',
    status: 'avanzado',
  },
  {
    name: 'Inseminación Intrauterina (IAU)',
    doctorName: 'Dra. Camila Osorio',
    specialty: 'Gineco-Obstetra Reproductiva',
    durationDays: 14,
    successRate: 34,
    costCop: 2800000,
    description: 'Capacitación espermática en laboratorio y depósito intrauterino sincrónico con ciclo ovulatorio.',
    status: 'disponible',
  },
  {
    name: 'Criopreservación de Oocitos (Vitrificación)',
    doctorName: 'Dra. Sofía Ramírez',
    specialty: 'Genetista Reproductiva',
    durationDays: 15,
    successRate: 94,
    costCop: 9200000,
    description: 'Congelación celular ultrarrápida a -196 °C para preservar el potencial reproductivo.',
    status: 'especializado',
  },
  {
    name: 'Diagnóstico Genético Preimplantacional (PGT-A)',
    doctorName: 'Dra. Sofía Ramírez',
    specialty: 'Genetista Reproductiva',
    durationDays: 32,
    successRate: 88,
    costCop: 18500000,
    description: 'Biopsia embrionaria en blastocisto día 5 para secuenciación de anomalías cromosómicas.',
    status: 'avanzado',
  },
  {
    name: 'Método ROPA (Maternidad Compartida)',
    doctorName: 'Dr. Alejandro Restrepo',
    specialty: 'Embriólogo Reproductivo',
    durationDays: 30,
    successRate: 76,
    costCop: 15800000,
    description: 'Procedimiento coordinado para parejas femeninas donde una paciente aporta óvulos y la otra gesta.',
    status: 'avanzado',
  },
  {
    name: 'Maduración In Vitro de Oocitos (MIV)',
    doctorName: 'Dra. Camila Osorio',
    specialty: 'Gineco-Obstetra Reproductiva',
    durationDays: 12,
    successRate: 46,
    costCop: 10400000,
    description: 'Cultivo especializado de óvulos inmaduros sin hiperestimulación hormonal.',
    status: 'especializado',
  },
];

export async function fetchItems(limit = 15): Promise<FertilityTreatment[]> {
  const { data } = await api.get<JsonPlaceholderPost[]>('/posts', {
    params: { _limit: limit },
  });

  return data.map((post, index) => {
    const catalog = FERTILITY_CATALOG[index % FERTILITY_CATALOG.length];
    return {
      id: post.id,
      name: catalog.name,
      title: catalog.name,
      body: post.body ? `${catalog.description}` : catalog.description,
      description: catalog.description,
      doctorName: catalog.doctorName,
      specialty: catalog.specialty,
      durationDays: catalog.durationDays,
      successRate: catalog.successRate,
      costCop: catalog.costCop,
      userId: 1,
      status: catalog.status,
    };
  });
}

export async function fetchItemById(id: number | string): Promise<FertilityTreatment> {
  const numericId = Number(id) || 1;
  const safeId = numericId > 0 && numericId <= 100 ? numericId : 1;
  const { data: post } = await api.get<JsonPlaceholderPost>(`/posts/${safeId}`);
  const catalog = FERTILITY_CATALOG[(post.id - 1) % FERTILITY_CATALOG.length];

  return {
    id: post.id,
    name: catalog.name,
    title: catalog.name,
    body: post.body ? `${catalog.description}` : catalog.description,
    description: catalog.description,
    doctorName: catalog.doctorName,
    specialty: catalog.specialty,
    durationDays: catalog.durationDays,
    successRate: catalog.successRate,
    costCop: catalog.costCop,
    userId: 1,
    status: catalog.status,
  };
}

export async function createItem(
  payload: Omit<FertilityTreatment, 'id'>
): Promise<FertilityTreatment> {
  const { data } = await api.post<JsonPlaceholderPost>('/posts', {
    title: payload.name || payload.title,
    body: payload.description || payload.body,
    userId: 1,
  });

  return {
    ...payload,
    id: data.id || Math.floor(Math.random() * 800 + 100),
  };
}

export async function updateItem(
  id: number | string,
  payload: Partial<Omit<FertilityTreatment, 'id'>>
): Promise<FertilityTreatment> {
  const safeId = Number(id) <= 100 ? Number(id) : 1;
  await api.put<JsonPlaceholderPost>(`/posts/${safeId}`, {
    id: safeId,
    title: payload.name || payload.title,
    body: payload.description || payload.body,
    userId: 1,
  });

  return {
    id: Number(id),
    name: payload.name ?? 'Tratamiento Actualizado',
    title: payload.title ?? payload.name ?? 'Tratamiento Actualizado',
    body: payload.body ?? payload.description ?? '',
    description: payload.description ?? '',
    doctorName: payload.doctorName ?? 'Especialista FertiVida',
    specialty: payload.specialty ?? 'Reproducción Asistida',
    durationDays: payload.durationDays ?? 15,
    successRate: payload.successRate ?? 70,
    costCop: payload.costCop ?? 10000000,
    userId: 1,
    status: payload.status ?? 'especializado',
  };
}
