import { z } from "zod";
import { registerSchema } from "./register.validator.js";

export const registerStaffSchema = registerSchema.extend({
  role: z.enum(["ADMIN", "CAJERO", "MOZO", "COCINERO"], {
    message: "Selecciona un rol de personal válido.",
  }),
});
