// ============================================
// SCHEMAS DE VALIDACIÓN ZOD — Autenticación FertiVida
// Validación estricta para Login y Registro Clínico
// ============================================
import { z } from 'zod';

export const loginSchema = z.object({
  username: z
    .string()
    .min(2, 'El usuario institucional debe tener al menos 2 caracteres')
    .max(50, 'El usuario no puede superar 50 caracteres')
    .trim(),
  password: z
    .string()
    .min(6, 'La contraseña debe tener al menos 6 caracteres')
    .max(100, 'Contraseña demasiado larga'),
});

export const registerSchema = z
  .object({
    username: z
      .string()
      .min(2, 'El identificador médico debe tener al menos 2 caracteres')
      .max(50, 'El identificador no puede superar 50 caracteres')
      .trim(),
    email: z
      .string()
      .email('Ingresa un correo electrónico válido')
      .toLowerCase(),
    specialty: z
      .string()
      .min(3, 'Especifica tu especialidad médica')
      .optional()
      .or(z.literal('')),
    medicalLicense: z
      .string()
      .min(4, 'Ingresa el registro médico colegiado')
      .optional()
      .or(z.literal('')),
    password: z
      .string()
      .min(6, 'La contraseña debe tener al menos 6 caracteres')
      .max(100, 'Contraseña demasiado larga'),
    confirmPassword: z.string().min(1, 'Debes confirmar la contraseña'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Las contraseñas no coinciden',
    path: ['confirmPassword'],
  });

export type LoginFormValues = z.infer<typeof loginSchema>;
export type RegisterFormValues = z.infer<typeof registerSchema>;
