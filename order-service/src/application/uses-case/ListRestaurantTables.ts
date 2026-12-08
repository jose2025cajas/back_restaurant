import type { RestaurantTable } from "../../domain/entities/RestaurantTable.js";
import type { RestaurantTableRepository } from "../../domain/repositories/RestaurantTableRepository.js";

export class ListRestaurantTables {
  constructor(
    private readonly tableRepository: RestaurantTableRepository,
  ) {}

  execute(): Promise<RestaurantTable[]> {
    return this.tableRepository.findAll();
  }
}