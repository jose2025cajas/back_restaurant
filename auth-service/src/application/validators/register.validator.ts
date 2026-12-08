import { z } from "zod";

export const registerSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(2, "El nombre debe tener al menos 2 caracteres")
    .max(100, "El nombre no puede superar 100 caracteres"),

  lastName: z
    .string()
    .trim()
    .min(2, "El apellido debe tener al menos 2 caracteres")
    .max(100, "El apellido no puede superar 100 caracteres"),

  email: z
    .string()
    .trim()
    .email("El correo electrónico no es válido")
    .max(150, "El correo no puede superar 150 caracteres"),

  password: z
    .string()
    .min(8, "La contraseña debe tener al menos 8 caracteres")
    .max(100, "La contraseña no puede superar 100 caracteres"),

  phone: z
    .string()
    .trim()
    .max(20, "El teléfono no puede superar 20 caracteres")
    .optional(),

  photoUrl: z
    .string()
    .trim()
    .url("La URL de la foto no es válida")
    .max(500, "La URL de la foto no puede superar 500 caracteres")
    .optional(),

  address: z
    .string()
    .trim()
    .max(255, "La dirección no puede superar 255 caracteres")
    .optional(),
});

export type RegisterInput =
  z.infer<typeof registerSchema>;