import type { Prisma } from "@prisma/client";
import { prisma } from "../../config/database.js";
import { Order } from "../../domain/entities/Order.js";
import { OrderItem } from "../../domain/entities/OrderItem.js";
import type { OrderRepository } from "../../domain/repositories/OrderRepository.js";

type OrderWithItems = Prisma.OrderGetPayload<{
  include: { items: true };
}>;

function toDomain(row: OrderWithItems): Order {
  return Order.create({
    id: row.id,
    orderNumber: row.orderNumber,
    userId: row.userId,
    type: row.type,
    tableId: row.tableId,
    customerName: row.customerName,
    customerPhone: row.customerPhone,
    deliveryAddress: row.deliveryAddress,
    items: row.items.map((item) => OrderItem.create({
      id: item.id,
      productId: item.productId,
      productName: item.productName,
      quantity: item.quantity,
      unitPrice: Number(item.unitPrice),
    })
    ),
    createdAt: row.createdAt,
    tableSessionId: row.tableSessionId,
  });
}

export class PrismaOrderRepository implements OrderRepository {
  async create(order: Order): Promise<Order> {
    const row = await prisma.order.create({
      data: {
        id: order.id,
        orderNumber: order.orderNumber,
        userId: order.userId,
        type: order.type,
        tableId: order.tableId,
        tableSessionId: order.tableSessionId,
        status: order.status,
        customerName: order.customerName,
        customerPhone: order.customerPhone ?? '',
        deliveryAddress: order.deliveryAddress,
        paymentMethod: order.paymentMethod,
        paymentStatus: order.paymentStatus,
        total: order.total,
        items: {
          create: order.items.map((item) => ({
            id: item.id,
            productId: item.productId,
            productName: item.productName,
            quantity: item.quantity,
            unitPrice: item.unitPrice,
            lineTotal: item.lineTotal,
          })),
        },
      },
      include: { items: true },
    });

    return toDomain(row);
  }

  async findById(id: string): Promise<Order | null> {
    const row = await prisma.order.findUnique({
      where: { id },
      include: { items: true },
    });

    return row ? toDomain(row) : null;
  }

  async findAll(): Promise<Order[]> {
    const rows = await prisma.order.findMany({
      include: { items: true },
      orderBy: { createdAt: "desc" },
    });

    return rows.map(toDomain);
  }

  async findByOrderNumber(orderNumber: string): Promise<Order | null> {
    const row = await prisma.order.findUnique({
      where: { orderNumber },
      include: { items: true },
    });

    return row ? toDomain(row) : null;
  }

  async findByUserId(userId: string): Promise<Order[]> {
    const rows = await prisma.order.findMany({
      where: { userId },
      include: { items: true },
      orderBy: { createdAt: "desc" },
    });

    return rows.map(toDomain);
  }
}