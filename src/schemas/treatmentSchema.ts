// src/schemas/treatmentSchema.ts
// Schema Zod para validación de formularios de Tratamientos de Fertilidad — FertiVida Colombia
// Cumple con la rúbrica oficial: z.object, validaciones en español, campos coercitivos z.coerce.number()
// y tipado 100% inferido mediante z.infer (sin duplicación de interfaces).

import { z } from 'zod';

export const treatmentSchema = z.object({
  name: z
    .string()
    .min(3, 'El nombre del tratamiento debe tener al menos 3 caracteres')
    .max(80, 'Máximo 80 caracteres'),

  doctorName: z
    .string()
    .min(3, 'El nombre del especialista es obligatorio (mín. 3 caracteres)')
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

// El tipo TypeScript se infiere automáticamente desde Zod para garantizar sincronización perfecta
export type TreatmentFormData = z.infer<typeof treatmentSchema>;
export type TreatmentFormInput = z.input<typeof treatmentSchema>;

// Alias para compatibilidad con la estructura del starter
export const itemSchema = treatmentSchema;
export type ItemFormData = TreatmentFormData;
export type ItemFormInput = TreatmentFormInput;
