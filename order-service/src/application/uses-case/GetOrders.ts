import type { Order } from "../../domain/entities/Order.js";
import type { OrderRepository } from "../../domain/repositories/OrderRepository.js";

export class GetOrders {
  constructor(
    private readonly orderRepository: OrderRepository,
  ) {}

  async execute(): Promise<Order[]> {
    return this.orderRepository.findAll();
  }
}