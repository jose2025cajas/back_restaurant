import type { RestaurantTable } from "../../domain/entities/RestaurantTable.js";
import type { RestaurantTableRepository } from "../../domain/repositories/RestaurantTableRepository.js";

export class SetRestaurantTableActive {
  constructor(
    private readonly tableRepository: RestaurantTableRepository,
  ) {}

  execute(
    id: string,
    isActive: boolean,
  ): Promise<RestaurantTable> {
    if (!id.trim()) {
      throw new Error("El ID de la mesa es obligatorio.");
    }

    return this.tableRepository.setActive(id, isActive);
  }
}