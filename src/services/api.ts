// src/services/api.ts
// Instancia de Axios y API Client para FertiVida Colombia.
// Consume la API de práctica JSONPlaceholder y transforma los datos al dominio de la Clínica de Fertilidad.

import axios from 'axios';
import type { FertilityTreatment, CreateTreatmentInput, TreatmentStatus } from '../types';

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

// Matriz de plantillas clínicas FertiVida para enriquecer los datos devueltos por la API de práctica
const FERTILITY_DOMAINS: Array<{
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
}> = [
  {
    name: 'Fecundación In Vitro (FIV + ICSI)',
    description: 'Procedimiento de reproducción asistida de alta complejidad con microinyección espermática e incubación embrionaria.',
    doctorName: 'Dr. Alejandro Restrepo',
    specialty: 'Embriólogo Reproductivo',
    successRate: '72%',
    durationDays: 28,
    costCop: '$12.500.000 COP',
    requirements: 'AMH > 1.0, muestra seminograma, evaluación endometrial.',
    branches: 'Bogotá Chicó · Medellín Poblado · Cali Ciudad Jardín',
    status: 'avanzado',
  },
  {
    name: 'Inseminación Artificial Intrauterina (IAU)',
    description: 'Depósito directo de espermatozoides capacitados en el útero en período fértil.',
    doctorName: 'Dra. Camila Osorio',
    specialty: 'Gineco-Obstetra Reproductiva',
    successRate: '32%',
    durationDays: 14,
    costCop: '$2.200.000 COP',
    requirements: 'Trompas permeables, conteo espermático > 5M.',
    branches: 'Bogotá Chicó · Barranquilla Prado · Bucaramanga',
    status: 'disponible',
  },
  {
    name: 'Criopreservación de Óvulos (Vitrificación)',
    description: 'Preservación criogénica de oocitos a -196 °C para mantener el potencial reproductivo futuro.',
    doctorName: 'Dra. Sofía Ramírez',
    specialty: 'Genetista Reproductiva',
    successRate: '95%',
    durationDays: 15,
    costCop: '$8.500.000 COP',
    requirements: 'Edad ideal < 35 años o indicación médica oncológica.',
    branches: 'Bogotá Chicó · Medellín Poblado',
    status: 'especializado',
  },
  {
    name: 'Test Genético Preimplantacional (PGT-A)',
    description: 'Diagnóstico cromosómico embrionario previo a la transferencia en FIV.',
    doctorName: 'Dra. Sofía Ramírez',
    specialty: 'Genetista Reproductiva',
    successRate: '99%',
    durationDays: 35,
    costCop: '$18.000.000 COP',
    requirements: 'Requerido en parejas con abortos de repetición o edad materna > 38 años.',
    branches: 'Bogotá Chicó · Medellín Poblado',
    status: 'avanzado',
  },
  {
    name: 'Método ROPA (Recepción de Oocitos de la Pareja)',
    description: 'Tratamiento de alta complejidad para parejas de mujeres donde una aporta el óvulo y la otra gesta el embarazo.',
    doctorName: 'Dr. Alejandro Restrepo',
    specialty: 'Embriólogo Reproductivo',
    successRate: '75%',
    durationDays: 30,
    costCop: '$14.000.000 COP',
    requirements: 'Evaluación ginecológica binomica, cariotipo de ambas pacientes.',
    branches: 'Bogotá Chicó · Medellín Poblado · Cali Ciudad Jardín',
    status: 'avanzado',
  },
  {
    name: 'Maduración In Vitro de Oocitos (MIV)',
    description: 'Técnica donde se obtienen óvulos inmaduros y se maduran en el laboratorio sin hiperestimulación ovárica.',
    doctorName: 'Dra. Camila Osorio',
    specialty: 'Gineco-Obstetra Reproductiva',
    successRate: '45%',
    durationDays: 12,
    costCop: '$9.800.000 COP',
    requirements: 'Indicado en pacientes con Síndrome de Ovario Poliquístico (SOP).',
    branches: 'Bogotá Chicó · Barranquilla Prado',
    status: 'especializado',
  },
];

/**
 * Consulta realmente los posts de JSONPlaceholder mediante Axios GET,
 * y transforma la respuesta al modelo estricto FertilityTreatment.
 */
export async function getTreatments(): Promise<FertilityTreatment[]> {
  const response = await apiClient.get<JsonPlaceholderPost[]>('/posts?_limit=6');

  return response.data.map((post: JsonPlaceholderPost, index: number) => {
    const domain = FERTILITY_DOMAINS[index % FERTILITY_DOMAINS.length];
    return {
      id: `TRT-FV-00${post.id}`,
      name: domain.name,
      description: post.body
        ? `${domain.description} [Ref API: ${post.title.slice(0, 20)}...]`
        : domain.description,
      doctorName: domain.doctorName,
      specialty: domain.specialty,
      successRate: domain.successRate,
      durationDays: domain.durationDays,
      costCop: domain.costCop,
      requirements: domain.requirements,
      branches: domain.branches,
      status: domain.status,
    };
  });
}

/**
 * Registra un nuevo tratamiento enviando una petición POST real con Axios a la API de práctica.
 */
export async function createTreatment(
  input: CreateTreatmentInput
): Promise<FertilityTreatment> {
  const response = await apiClient.post<JsonPlaceholderPost>('/posts', {
    title: input.name,
    body: input.description,
    userId: 1,
  });

  return {
    id: `TRT-FV-${response.data.id || Math.floor(Math.random() * 900 + 100)}`,
    name: input.name,
    description: input.description,
    doctorName: input.doctorName,
    specialty: input.specialty,
    successRate: input.successRate,
    durationDays: input.durationDays,
    costCop: input.costCop,
    requirements: input.requirements,
    branches: input.branches,
    status: input.status,
  };
}
