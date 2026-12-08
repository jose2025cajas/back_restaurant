import { z } from "zod";

export const createOrderSchema = z
  .object({
    type: z.enum(["DELIVERY", "PICKUP", "DINE_IN"]),

    customerName: z.string().trim().min(1).max(150).optional(),

    customerPhone: z.string().trim().min(1).max(20).nullable().optional(),

    deliveryAddress: z.string().trim().max(500).optional().nullable(),

    tableQrToken: z.uuid().optional(),

    tableSessionId: z.uuid().optional(),

    items: z
      .array(
        z.object({
          productId: z.uuid(),
          itemType: z.enum(["PRODUCT", "COMBO"]).default("PRODUCT"),
          quantity: z.number().int().positive(),
        }),
      )
      .min(1),
  })
  .superRefine((data, context) => {
    if (
      data.type === "PICKUP" &&
      data.deliveryAddress?.trim()
    ) {
      context.addIssue({
        code: "custom",
        path: ["deliveryAddress"],
        message: "El recojo en local no debe incluir dirección.",
      });
    }

    if (data.type === "DINE_IN" && (!data.tableQrToken || !data.tableSessionId)) {
      context.addIssue({
        code: "custom",
        path: [!data.tableQrToken ? "tableQrToken" : "tableSessionId"],
        message: "El pedido en mesa requiere el QR y la sesión activa.",
      });
    }

    if (data.type !== "DINE_IN" && (data.tableQrToken || data.tableSessionId)) {
      context.addIssue({
        code: "custom",
        path: [data.tableQrToken ? "tableQrToken" : "tableSessionId"],
        message: "Los datos de sesión solo se usan para pedidos en mesa.",
      });
    }
  });
