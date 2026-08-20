// src/navigation/types.ts
// Define los tipos de parámetros para cada navigator.
// Habilita autocompletado y verificación en tiempo de compilación.

// ============================================
// TAB NAVIGATOR — pestañas de nivel raíz
// ============================================
export type RootTabParamList = {
  // Pestaña principal: catálogo de tratamientos con Stack interno (lista → detalle)
  Home: undefined;
  // Pestaña secundaria: tratamientos guardados / de alta prioridad
  Favorites: undefined;
};

// ============================================
// STACK NAVIGATOR — anidado dentro de la pestaña Home
// ============================================
export type HomeStackParamList = {
  // Pantalla de lista (sin params)
  HomeList: undefined;
  // Pantalla de detalle — recibe todos los datos del tratamiento seleccionado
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
};
