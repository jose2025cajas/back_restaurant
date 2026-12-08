import type { RestaurantTable } from "../../domain/entities/RestaurantTable.js";
import type { RestaurantTableRepository } from "../../domain/repositories/RestaurantTableRepository.js";

export class CreateRestaurantTable {
  constructor(
    private readonly tableRepository: RestaurantTableRepository,
  ) {}

  async execute(input: {
    number: number;
    capacity: number;
  }): Promise<RestaurantTable> {
    if (!Number.isInteger(input.number) || input.number <= 0) {
      throw new Error("El número de mesa debe ser un entero positivo.");
    }

    if (!Number.isInteger(input.capacity) || input.capacity <= 0) {
      throw new Error("La capacidad debe ser un entero positivo.");
    }

    return this.tableRepository.create(input);
  }
}