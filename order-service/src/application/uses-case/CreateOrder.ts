import type { CreateOrderDto } from "../dto/CreateOrderDto.js";
import type { OrderCatalog } from "../ports/OrderCatalog.js";
import type { OrderRepository } from "../../domain/repositories/OrderRepository.js";
import type { RestaurantTableRepository } from "../../domain/repositories/RestaurantTableRepository.js";
import type { TableSessionRepository } from "../../domain/repositories/TableSessionRepository.js";
import type { OrderEventPublisher } from "../ports/OrderEventPublisher.js";
import { Order } from "../../domain/entities/Order.js";
import { OrderItem } from "../../domain/entities/OrderItem.js";

export class CreateOrder {
  constructor(
    private readonly orderRepository: OrderRepository,
    private readonly catalog: OrderCatalog,
    private readonly tableRepository: RestaurantTableRepository,
    private readonly tableSessionRepository: TableSessionRepository,
    private readonly eventPublisher: OrderEventPublisher,
  ) {}

  async execute(data: CreateOrderDto): Promise<Order> {
    if (data.items.length === 0) {
      throw new Error("La orden debe incluir al menos un producto.");
    }

    for (const item of data.items) {
      if (!Number.isInteger(item.quantity) || item.quantity < 1) {
        throw new Error("La cantidad debe ser un entero positivo.");
      }
    }

    let tableId: string | null = null;
    let tableSessionId: string | null = null;
    let tableSessionName: string | null = null;
    const tableQrToken = data.tableQrToken?.trim();

    if (data.type === "DINE_IN") {
      if (!tableQrToken) {
        throw new Error("El pedido en mesa requiere el token del QR.");
      }

      const table =
        await this.tableRepository.findByQrToken(tableQrToken);

      if (!table || !table.isActive) {
        throw new Error("La mesa no existe o está inactiva.");
      }

      tableId = table.id;
      const requestedSessionId = data.tableSessionId?.trim();
      if (!requestedSessionId) {
        throw new Error("El pedido debe indicar la sesión activa de la mesa.");
      }
      const activeSession = await this.tableSessionRepository.findOpenByIdAndTable(
        requestedSessionId,
        table.id,
      );
      if (!activeSession) {
        throw new Error("La sesión de mesa ya no está activa o no corresponde a este QR.");
      }
      if (!activeSession.customerName) {
        throw new Error("Primero registra el nombre de la sesión antes de pedir.");
      }
      tableSessionId = activeSession.id;
      tableSessionName = activeSession.customerName;
    } else if (tableQrToken) {
      throw new Error(
        "El token QR solo se debe enviar para pedidos en mesa.",
      );
    }

    const uniqueItems = [...new Map(
      data.items.map((item) => [`${item.itemType}:${item.productId}`, {
        productId: item.productId,
        itemType: item.itemType,
      }]),
    ).values()];
    const catalogItems = await this.catalog.getItems(uniqueItems);
    const catalogById = new Map(
      catalogItems.map((item) => [`${item.itemType}:${item.productId}`, item]),
    );

    const orderItems = data.items.map((requestedItem) => {
      const product = catalogById.get(`${requestedItem.itemType}:${requestedItem.productId}`);

      if (!product) {
        throw new Error(
          `El ${requestedItem.itemType === "COMBO" ? "combo" : "producto"} ${requestedItem.productId} no existe.`,
        );
      }

      if (!product.isAvailable) {
        throw new Error(
          `El artículo ${product.productName} no está disponible.`,
        );
      }

      return OrderItem.create({
        id: crypto.randomUUID(),
        productId: product.productId,
        productName: product.productName,
        quantity: requestedItem.quantity,
        unitPrice: product.unitPrice,
      });
    });

    // Se obtiene después de validar el catálogo, para no abrir una sesión
    // cuando el pedido contiene productos inválidos o no disponibles.
    const now = new Date();

    const order = Order.create({
      id: crypto.randomUUID(),
      orderNumber: `ORD-${now.getTime()}-${crypto
        .randomUUID()
        .slice(0, 6)
        .toUpperCase()}`,
      userId: data.userId?.trim() || null,
      type: data.type,
      tableId,
      tableSessionId,
      customerName: tableSessionName ?? data.customerName,
      customerPhone: data.customerPhone ?? null,
      deliveryAddress:
        data.type === "DELIVERY"
          ? data.deliveryAddress ?? null
          : null,
      items: orderItems,
      createdAt: now,
    });

    const createdOrder = await this.orderRepository.create(order);

    this.eventPublisher.publishOrderCreated(createdOrder);

    return createdOrder;
  }
}
