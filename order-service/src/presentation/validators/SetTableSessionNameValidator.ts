import { z } from "zod";

export const setTableSessionNameSchema = z.object({
  tableQrToken: z.uuid(),
  customerName: z.string().trim().min(2).max(150),
});
