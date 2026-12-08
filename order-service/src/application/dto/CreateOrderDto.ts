import type { OrderType } from "../../domain/entities/Order.js";
import type { RequestedOrderItem } from "../ports/OrderCatalog.js";

export interface CreateOrderDto {
  userId?: string | null | undefined;
  type: OrderType;
  customerName: string;
  customerPhone?: string | null | undefined;
  deliveryAddress?: string | null | undefined;
  tableQrToken?: string | null | undefined;
  tableSessionId?: string | null | undefined;
  items: RequestedOrderItem[];
}
