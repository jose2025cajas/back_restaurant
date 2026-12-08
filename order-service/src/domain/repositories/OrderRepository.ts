import type { Order } from "../entities/Order.js";

export interface OrderRepository {
  create(order: Order): Promise<Order>;

  findById(id: string): Promise<Order | null>;

  findByOrderNumber(orderNumber: string): Promise<Order | null>;

  findAll(): Promise<Order[]>;

  findByUserId(userId: string): Promise<Order[]>;
}