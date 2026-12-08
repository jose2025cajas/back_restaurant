import { z } from "zod";

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .email("El correo electrónico no es válido")
    .max(150, "El correo no puede superar 150 caracteres"),

  password: z
    .string()
    .min(1, "La contraseña es requerida")
    .max(100, "La contraseña no puede superar 100 caracteres"),
});

export type LoginInput =
  z.infer<typeof loginSchema>;