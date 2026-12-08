import type { Product as PrismaProduct } from "@prisma/client";

import { prisma } from "../../config/database.js";
import { Product } from "../../domain/entities/Product.js";
import type { ProductRepository } from "../../domain/repositories/ProductRepository.js";

export class PrismaProductRepository
  implements ProductRepository
{
  private toDomain(
    product: PrismaProduct,
  ): Product {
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

  async findAll(): Promise<Product[]> {
    const products =
      await prisma.product.findMany({
        orderBy: {
          name: "asc",
        },
      });

    return products.map(
      (product) => this.toDomain(product),
    );
  }

  async findAllAvailable(): Promise<Product[]> {
    const products =
      await prisma.product.findMany({
        where: {
          isAvailable: true,
        },
        orderBy: {
          name: "asc",
        },
      });

    return products.map(
      (product) => this.toDomain(product),
    );
  }

  async findById(
    id: string,
  ): Promise<Product | null> {
    const product =
      await prisma.product.findUnique({
        where: {
          id,
        },
      });

    if (!product) {
      return null;
    }

    return this.toDomain(product);
  }

  async findByCode(
    code: string,
  ): Promise<Product | null> {
    const product =
      await prisma.product.findUnique({
        where: {
          code,
        },
      });

    if (!product) {
      return null;
    }

    return this.toDomain(product);
  }

  async findByCategoryId(
    categoryId: string,
  ): Promise<Product[]> {
    const products =
      await prisma.product.findMany({
        where: {
          categoryId,
        },
        orderBy: {
          name: "asc",
        },
      });

    return products.map(
      (product) => this.toDomain(product),
    );
  }

  async create(
    product: Product,
  ): Promise<Product> {
    const created =
      await prisma.product.create({
        data: {
          id: product.id,
          code: product.code,
          categoryId: product.categoryId,
          name: product.name,
          description: product.description ?? null,
          price: product.price,
          imageUrl: product.imageUrl ?? null,
          isAvailable: product.isAvailable,
        },
      });

    return this.toDomain(created);
  }

  async update(
    product: Product,
  ): Promise<Product> {
    const updated =
      await prisma.product.update({
        where: {
          id: product.id,
        },
        data: {
          code: product.code,
          categoryId: product.categoryId,
          name: product.name,
          description: product.description ?? null,
          price: product.price,
          imageUrl: product.imageUrl ?? null,
          isAvailable: product.isAvailable,
        },
      });

    return this.toDomain(updated);
  }

  async updateAvailability(
    id: string,
    isAvailable: boolean,
  ): Promise<Product> {
    const updated =
      await prisma.product.update({
        where: {
          id,
        },
        data: {
          isAvailable,
        },
      });

    return this.toDomain(updated);
  }

  async delete(
    id: string,
  ): Promise<void> {
    await prisma.product.delete({
      where: {
        id,
      },
    });
  }
}