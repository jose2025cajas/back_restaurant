import type { Order } from "../../domain/entities/Order.js";

export interface OrderEventPublisher {
  publishOrderCreated(order: Order): void;
}