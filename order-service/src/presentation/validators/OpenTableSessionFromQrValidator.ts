import { z } from "zod";

export const openTableSessionFromQrSchema = z.object({
  tableQrToken: z.uuid(),
});
