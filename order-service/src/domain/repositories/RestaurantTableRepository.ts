import type { RestaurantTable } from "../entities/RestaurantTable.js";

export interface CreateRestaurantTableData {
  number: number;
  capacity: number;
}

export interface RestaurantTableRepository {
  create(data: CreateRestaurantTableData): Promise<RestaurantTable>;

  findById(id: string): Promise<RestaurantTable | null>;

  findByQrToken(qrToken: string): Promise<RestaurantTable | null>;

  findAll(): Promise<RestaurantTable[]>;

  setActive(
    id: string,
    isActive: boolean,
  ): Promise<RestaurantTable>;
}