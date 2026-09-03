// src/navigation/types.ts
// Tipos de navegación para la Semana 05.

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
    status: string;
  };
  CreateTreatment: undefined;
};
