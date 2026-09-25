// src/navigation/types.ts
// Tipado del stack de navegación para la Semana 06

export type RootStackParamList = {
  Home: undefined;
  Create: undefined;
  Edit: { id: number | string; name: string };
};
