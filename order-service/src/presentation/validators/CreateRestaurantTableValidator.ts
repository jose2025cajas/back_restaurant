import { z } from "zod";

export const createRestaurantTableSchema = z.object({
  number: z.number().int().positive(),
  capacity: z.number().int().positive(),
});