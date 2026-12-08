import type { Request, Response } from "express";

import type { CreateOrder } from "../../application/uses-case/CreateOrder.js";
import { customerProfileProvider } from "../../config/container.js";
import { createOrderSchema } from "../validators/CreateOrderValidator.js";
import type { GetOrders } from "../../application/uses-case/GetOrders.js";
import type { GetMyOrders } from "../../application/uses-case/GetMyOrders.js";

export class OrderController {
  constructor(
    private readonly createOrder: CreateOrder,
    private readonly getOrders: GetOrders,
    private readonly getMyOrders: GetMyOrders,
  ) { }

  list = async (
    _request: Request,
    response: Response,
  ): Promise<void> => {
    try {
      const orders = await this.getOrders.execute();

      response.status(200).json({
        success: true,
        data: orders.map((order) => ({
          id: order.id,
          orderNumber: order.orderNumber,
          type: order.type,
          tableId: order.tableId,
          status: order.status,
          customerName: order.customerName,
          customerPhone: order.customerPhone,
          deliveryAddress: order.deliveryAddress,
          paymentMethod: order.paymentMethod,
          paymentStatus: order.paymentStatus,
          total: order.total,
          items: order.items.map((item) => ({
            productId: item.productId,
            productName: item.productName,
            quantity: item.quantity,
            unitPrice: item.unitPrice,
            lineTotal: item.lineTotal,
          })),
          createdAt: order.createdAt,
        })),
      });
    } catch {
      response.status(500).json({
        success: false,
        message: "No se pudieron obtener los pedidos.",
      });
    }
  };

  create = async (
    request: Request,
    response: Response,
  ): Promise<void> => {
    const validation = createOrderSchema.safeParse(request.body);

    if (!validation.success) {
      response.status(400).json({
        success: false,
        message: "Los datos de la orden no son válidos.",
        errors: validation.error.flatten(),
      });
      return;
    }

    try {
      let profile:
        | Awaited<
          ReturnType<
            typeof customerProfileProvider.getCurrentProfile
          >
        >
        | null = null;

      if (request.user) {
        const authorization = request.headers.authorization;
        const accessToken = authorization?.startsWith("Bearer ")
          ? authorization.slice("Bearer ".length).trim()
          : "";

        if (!accessToken) {
          response.status(401).json({
            success: false,
            message: "No se encontró el token de acceso.",
          });
          return;
        }

        try {
          profile =
            await customerProfileProvider.getCurrentProfile(
              accessToken,
            );
        } catch {
          response.status(502).json({
            success: false,
            message: "No se pudieron consultar los datos del perfil.",
          });
          return;
        }
      }

      const profileName = profile
        ? `${profile.firstName} ${profile.lastName}`.trim()
        : "";

      const customerName =
        profileName || validation.data.customerName;

      const customerPhone = validation.data.type === "DINE_IN"
        ? null
        : profile?.phone?.trim() || validation.data.customerPhone || null;

      const deliveryAddress =
        validation.data.type === "DELIVERY"
          ? profile?.address?.trim() ||
          validation.data.deliveryAddress ||
          null
          : null;

      if (!customerName || (validation.data.type !== "DINE_IN" && !customerPhone)) {
        response.status(400).json({
          success: false,
          message:
            "Debes enviar nombre y teléfono para este tipo de pedido si esos datos no están en tu perfil.",
        });
        return;
      }

      if (
        validation.data.type === "DELIVERY" &&
        !deliveryAddress
      ) {
        response.status(400).json({
          success: false,
          message:
            "Debes enviar una dirección para delivery si no está en tu perfil.",
        });
        return;
      }

      const order = await this.createOrder.execute({
        ...validation.data,
        customerName,
        customerPhone,
        deliveryAddress,
        userId: request.user?.profileId ?? null,
      });

      response.status(201).json({
        success: true,
        data: {
          id: order.id,
          orderNumber: order.orderNumber,
          type: order.type,
          tableId: order.tableId,
          status: order.status,
          customerName: order.customerName,
          customerPhone: order.customerPhone,
          deliveryAddress: order.deliveryAddress,
          paymentMethod: order.paymentMethod,
          paymentStatus: order.paymentStatus,
          total: order.total,
          items: order.items.map((item) => ({
            productId: item.productId,
            productName: item.productName,
            quantity: item.quantity,
            unitPrice: item.unitPrice,
            lineTotal: item.lineTotal,
          })),
          createdAt: order.createdAt,
        },
      });
    } catch (error) {
      response.status(422).json({
        success: false,
        message:
          error instanceof Error
            ? error.message
            : "No se pudo crear la orden.",
      });
    }
  };


  listMine = async (
  request: Request,
  response: Response,
): Promise<void> => {
  const profileId = request.user?.profileId;

  if (!profileId) {
    response.status(401).json({
      success: false,
      message: "Debes iniciar sesión para consultar tus pedidos.",
    });
    return;
  }

  try {
    const orders = await this.getMyOrders.execute(profileId);

    response.status(200).json({
      success: true,
      data: orders.map((order) => ({
        id: order.id,
        orderNumber: order.orderNumber,
        type: order.type,
        tableId: order.tableId,
        status: order.status,
        customerName: order.customerName,
        customerPhone: order.customerPhone,
        deliveryAddress: order.deliveryAddress,
        paymentMethod: order.paymentMethod,
        paymentStatus: order.paymentStatus,
        total: order.total,
        items: order.items.map((item) => ({
          productId: item.productId,
          productName: item.productName,
          quantity: item.quantity,
          unitPrice: item.unitPrice,
          lineTotal: item.lineTotal,
        })),
        createdAt: order.createdAt,
      })),
    });
  } catch {
    response.status(500).json({
      success: false,
      message: "No se pudieron obtener tus pedidos.",
    });
  }
};
}
