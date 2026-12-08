import type { CreateProductDto } from "../../dto/product/CreateProductDto.js";
import { ProductValidator } from "../../validators/product/ProductValidator.js";
import { Product } from "../../../domain/entities/Product.js";
import type { ProductRepository } from "../../../domain/repositories/ProductRepository.js";
import type { CategoryRepository } from "../../../domain/repositories/CategoryRepository.js";

export class CreateProduct {
  constructor(
    private readonly productRepository: ProductRepository,
    private readonly categoryRepository: CategoryRepository,
  ) {}

  public async execute(
    data: CreateProductDto,
  ): Promise<Product> {
    ProductValidator.validateCreate(data);

    const category =
      await this.categoryRepository.findById(
        data.categoryId,
      );

    if (!category) {
      throw new Error(
        "La categoría no existe.",
      );
    }

    const existingProduct =
      await this.productRepository.findByCode(
        data.code.trim(),
      );

    if (existingProduct) {
      throw new Error(
        "Ya existe un producto con ese código.",
      );
    }

    const product = Product.create({
      id: crypto.randomUUID(),
      code: data.code.trim(),
      categoryId: data.categoryId,
      name: data.name.trim(),
      description: data.description ?? null,
      price: data.price,
      imageUrl: data.imageUrl ?? null,
      isAvailable: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    return this.productRepository.create(product);
  }
}