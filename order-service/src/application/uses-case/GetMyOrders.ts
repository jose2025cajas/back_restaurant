import type { Order } from "../../domain/entities/Order.js";
import type { OrderRepository } from "../../domain/repositories/OrderRepository.js";

export class GetMyOrders {
  private readonly orderRepository: OrderRepository;

  constructor(orderRepository: OrderRepository) {
    this.orderRepository = orderRepository;
  }

  async execute(userId: string): Promise<Order[]> {
    return this.orderRepository.findByUserId(userId);
  }
}