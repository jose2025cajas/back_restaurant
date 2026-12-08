import type {
  Category as PrismaCategory,
  Product as PrismaProduct,
} from "@prisma/client";

import { prisma } from "../../config/database.js";
import { Category } from "../../domain/entities/Category.js";
import { Product } from "../../domain/entities/Product.js";
import type { CategoryWithProducts } from "../../domain/entities/CategoryWithProducts.js";
import type { CategoryRepository } from "../../domain/repositories/CategoryRepository.js";

export class PrismaCategoryRepository implements CategoryRepository {
  private toDomain(category: PrismaCategory): Category {
    return Category.create({
      id: category.id,
      name: category.name,
      description: category.description,
      imageUrl: category.imageUrl,
      isActive: category.isActive,
      createdAt: category.createdAt,
      updatedAt: category.updatedAt,
    });
  }

  private toProductDomain(product: PrismaProduct): Product {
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

  async findAll(): Promise<Category[]> {
    const categories = await prisma.category.findMany({
      orderBy: {
        name: "asc",
      },
    });

    return categories.map((category) => this.toDomain(category));
  }

  async findAllWithProducts(): Promise<CategoryWithProducts[]> {
    const categories = await prisma.category.findMany({
      where: {
        isActive: true,
      },
      orderBy: {
        name: "asc",
      },
      include: {
        products: {
          where: {
            isAvailable: true,
          },
          orderBy: {
            name: "asc",
          },
        },
      },
    });

    return categories.map((category) => ({
      category: this.toDomain(category),
      products: category.products.map((product) =>
        this.toProductDomain(product),
      ),
    }));
  }

  async findById(id: string): Promise<Category | null> {
    const category = await prisma.category.findUnique({
      where: { id },
    });

    if (!category) {
      return null;
    }

    return this.toDomain(category);
  }

  async findByName(name: string): Promise<Category | null> {
    const category = await prisma.category.findUnique({
      where: {
        name,
      },
    });

    if (!category) {
      return null;
    }

    return this.toDomain(category);
  }

  async create(category: Category): Promise<Category> {
    const created = await prisma.category.create({
      data: {
        id: category.id,
        name: category.name,
        description: category.description,
        imageUrl: category.imageUrl,
        isActive: category.isActive,
      },
    });

    return this.toDomain(created);
  }

  async update(category: Category): Promise<Category> {
    const updated = await prisma.category.update({
      where: {
        id: category.id,
      },
      data: {
        name: category.name,
        description: category.description,
        imageUrl: category.imageUrl,
        isActive: category.isActive,
      },
    });

    return this.toDomain(updated);
  }

  async delete(id: string): Promise<void> {
    await prisma.category.delete({
      where: { id },
    });
  }
}