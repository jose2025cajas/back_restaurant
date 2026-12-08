import type { Prisma } from "@prisma/client";
import { prisma } from "../../config/database.js";
import { Product } from "../../domain/entities/Product.js";
import type { FavoriteRepository } from "../../domain/repositories/FavoriteRepository.js";

type FavoriteWithProduct = Prisma.FavoriteGetPayload<{
  include: { product: true };
}>;

export class PrismaFavoriteRepository implements FavoriteRepository {
  private toProduct(favorite: FavoriteWithProduct): Product {
    const product = favorite.product;

    return Product.create({
      id: product.id,
      code: product.code,
      categoryId: product.categoryId,
      name: product.name,
      description: product.description,
      price: Number(product.price),
      imageUrl: product.imageUrl,
      isAvailable: product.isAvailable,
      createdAt: product.createdAt,
      updatedAt: product.updatedAt,
    });
  }

  async findByProfileId(profileId: string): Promise<Product[]> {
    const favorites = await prisma.favorite.findMany({
      where: { profileId },
      include: { product: true },
      orderBy: { createdAt: "desc" },
    });

    return favorites.map((favorite) => this.toProduct(favorite));
  }

  async add(profileId: string, productId: string): Promise<void> {
    await prisma.favorite.upsert({
      where: {
        profileId_productId: {
          profileId,
          productId,
        },
      },
      update: {},
      create: {
        profileId,
        productId,
      },
    });
  }

  async remove(profileId: string, productId: string): Promise<void> {
    await prisma.favorite.deleteMany({
      where: {
        profileId,
        productId,
      },
    });
  }
}