import type { OrderItem } from "./OrderItem.js";

export type OrderType = "DELIVERY" | "PICKUP" | "DINE_IN";

export type OrderStatus =
  | "PENDING_PAYMENT"
  | "CONFIRMED"
  | "PREPARING"
  | "READY"
  | "COMPLETED"
  | "CANCELLED";

export type PaymentStatus =
  | "PENDING"
  | "PAID"
  | "FAILED"
  | "REFUNDED";

export interface OrderProps {
  id: string;
  orderNumber: string;
  userId: string | null;
  type: OrderType;
  tableId: string | null;
  tableSessionId: string | null;
  customerName: string;
  customerPhone: string | null;
  deliveryAddress: string | null;
  items: OrderItem[];
  createdAt: Date;
}

export class Order {
  private constructor(private readonly props: OrderProps) {}

  static create(props: OrderProps): Order {
    if (!props.customerName.trim()) {
      throw new Error("El nombre del cliente es obligatorio.");
    }

    if (props.type !== "DINE_IN" && !props.customerPhone?.trim()) {
      throw new Error("El teléfono del cliente es obligatorio.");
    }

    if (props.type === "DELIVERY") {
      if (!props.deliveryAddress?.trim()) {
        throw new Error("La dirección es obligatoria para delivery.");
      }

      if (props.tableId || props.tableSessionId) {
        throw new Error("Un pedido delivery no puede tener mesa.");
      }
    }

    if (props.type === "PICKUP") {
      if (props.deliveryAddress?.trim()) {
        throw new Error(
          "El recojo en local no debe incluir dirección de delivery.",
        );
      }

      if (props.tableId || props.tableSessionId) {
        throw new Error("Un pedido de recojo no puede tener mesa.");
      }
    }

    if (props.type === "DINE_IN") {
      if (!props.tableId) {
        throw new Error("El pedido en mesa debe estar asociado a una mesa.");
      }

      if (!props.tableSessionId) {
        throw new Error(
          "El pedido en mesa debe estar asociado a una sesión abierta.",
        );
      }

      if (props.deliveryAddress?.trim()) {
        throw new Error(
          "Un pedido en mesa no debe incluir dirección de delivery.",
        );
      }
    }

    if (props.items.length === 0) {
      throw new Error("La orden debe incluir al menos un producto.");
    }

    return new Order({
      ...props,
      customerName: props.customerName.trim(),
      customerPhone: props.customerPhone?.trim() || null,
      deliveryAddress: props.deliveryAddress?.trim() || null,
      items: [...props.items],
    });
  }

  get id(): string {
    return this.props.id;
  }

  get orderNumber(): string {
    return this.props.orderNumber;
  }

  get userId(): string | null {
    return this.props.userId;
  }

  get type(): OrderType {
    return this.props.type;
  }

  get tableId(): string | null {
    return this.props.tableId;
  }

  get tableSessionId(): string | null {
    return this.props.tableSessionId;
  }

  get status(): OrderStatus {
    return "PENDING_PAYMENT";
  }

  get paymentMethod(): "ONLINE" {
    return "ONLINE";
  }

  get paymentStatus(): PaymentStatus {
    return "PENDING";
  }

  get customerName(): string {
    return this.props.customerName;
  }

  get customerPhone(): string | null {
    return this.props.customerPhone;
  }

  get deliveryAddress(): string | null {
    return this.props.deliveryAddress;
  }

  get items(): OrderItem[] {
    return [...this.props.items];
  }

  get total(): number {
    const amount = this.props.items.reduce(
      (sum, item) => sum + item.lineTotal,
      0,
    );

    return Math.round(amount * 100) / 100;
  }

  get createdAt(): Date {
    return this.props.createdAt;
  }
}
