import type { Order } from "../../domain/entities/Order.js";
import type { OrderEventPublisher } from "../../application/ports/OrderEventPublisher.js";
import { getSocketServer } from "./SocketServer.js";

export class SocketIoOrderEventPublisher
  implements OrderEventPublisher
{
  publishOrderCreated(order: Order): void {
    const socketServer = getSocketServer();

    if (!socketServer) {
      return;
    }

    socketServer.to("orders:staff").emit("order:created", {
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
    });
  }
}