import type { UpdateProductDto } from "../../dto/product/UpdateProductDto.js";
import { ProductValidator } from "../../validators/product/ProductValidator.js";
import { Product } from "../../../domain/entities/Product.js";
import type { ProductRepository } from "../../../domain/repositories/ProductRepository.js";
import type { CategoryRepository } from "../../../domain/repositories/CategoryRepository.js";

export class UpdateProduct {
  constructor(
    private readonly productRepository: ProductRepository,
    private readonly categoryRepository: CategoryRepository,
  ) {}

  public async execute(
    id: string,
    data: UpdateProductDto,
  ): Promise<Product> {
    ProductValidator.validateUpdate(data);

    const product =
      await this.productRepository.findById(id);

    if (!product) {
      throw new Error(
        "El producto no existe.",
      );
    }

    if (data.code !== undefined) {
      const existingProduct =
        await this.productRepository.findByCode(
          data.code.trim(),
        );

      if (
        existingProduct &&
        existingProduct.id !== product.id
      ) {
        throw new Error(
          "Ya existe un producto con ese código.",
        );
      }
    }

    if (data.categoryId !== undefined) {
      const category =
        await this.categoryRepository.findById(
          data.categoryId,
        );

      if (!category) {
        throw new Error(
          "La categoría no existe.",
        );
      }
    }

    const updatedProduct = Product.create({
      id: product.id,

      code:
        data.code !== undefined
          ? data.code.trim()
          : product.code,

      categoryId:
        data.categoryId !== undefined
          ? data.categoryId
          : product.categoryId,

      name:
        data.name !== undefined
          ? data.name.trim()
          : product.name,

      description:
        data.description !== undefined
          ? data.description
          : product.description,

      price:
        data.price !== undefined
          ? data.price
          : product.price,

      imageUrl:
        data.imageUrl !== undefined
          ? data.imageUrl
          : product.imageUrl,

      isAvailable:
        data.isAvailable !== undefined
          ? data.isAvailable
          : product.isAvailable,

      createdAt: product.createdAt,
      updatedAt: new Date(),
    });

    return this.productRepository.update(
      updatedProduct,
    );
  }
}