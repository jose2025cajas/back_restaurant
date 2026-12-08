import { prisma } from "../../config/database.js";

import type {
  CreateRestaurantTableData,
  RestaurantTableRepository,
} from "../../domain/repositories/RestaurantTableRepository.js";

import type { RestaurantTable } from "../../domain/entities/RestaurantTable.js";

export class PrismaRestaurantTableRepository
  implements RestaurantTableRepository
{
  async create(
    data: CreateRestaurantTableData,
  ): Promise<RestaurantTable> {
    return prisma.restaurantTable.create({
      data: {
        number: data.number,
        capacity: data.capacity,
      },
    });
  }

  async findById(id: string): Promise<RestaurantTable | null> {
    return prisma.restaurantTable.findUnique({
      where: { id },
    });
  }

  async findByQrToken(
    qrToken: string,
  ): Promise<RestaurantTable | null> {
    return prisma.restaurantTable.findUnique({
      where: { qrToken },
    });
  }

  async findAll(): Promise<RestaurantTable[]> {
    return prisma.restaurantTable.findMany({
      orderBy: { number: "asc" },
    });
  }

  async setActive(
    id: string,
    isActive: boolean,
  ): Promise<RestaurantTable> {
    return prisma.restaurantTable.update({
      where: { id },
      data: { isActive },
    });
  }
}