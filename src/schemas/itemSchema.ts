// src/schemas/itemSchema.ts
// Schema Zod para validar el formulario de tratamientos de FertiVida Colombia — Semana 07.

import { z } from 'zod';

export const itemSchema = z.object({
  name: z
    .string()
    .min(3, 'El nombre del tratamiento debe tener al menos 3 caracteres')
    .max(80, 'Máximo 80 caracteres'),

  doctorName: z
    .string()
    .min(3, 'El nombre del especialista es obligatorio')
    .max(60, 'Máximo 60 caracteres'),

  specialty: z
    .string()
    .min(3, 'La especialidad médica es obligatoria')
    .max(60, 'Máximo 60 caracteres'),

  durationDays: z.coerce
    .number()
    .int('La duración debe ser un número entero')
    .positive('La duración debe ser mayor a 0 días')
    .max(180, 'Máximo 180 días por ciclo'),

  successRate: z.coerce
    .number()
    .min(1, 'La tasa mínima de éxito es 1%')
    .max(100, 'La tasa máxima de éxito es 100%'),

  costCop: z.coerce
    .number()
    .positive('El costo debe ser mayor a 0 COP'),

  description: z
    .string()
    .min(10, 'La descripción clínica debe tener al menos 10 caracteres')
    .max(300, 'Máximo 300 caracteres'),
});

// El tipo se infiere del schema — no duplicar con interface manual
export type ItemFormData = z.infer<typeof itemSchema>;
export type ItemFormInput = z.input<typeof itemSchema>;
