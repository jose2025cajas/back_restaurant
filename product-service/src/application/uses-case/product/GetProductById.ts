import { Product } from "../../../domain/entities/Product.js";
import type { ProductRepository } from "../../../domain/repositories/ProductRepository.js";

export class GetProductById {
  constructor(
    private readonly productRepository: ProductRepository,
  ) {}

  public async execute(
    id: string,
  ): Promise<Product> {
    const product =
      await this.productRepository.findById(id);

    if (!product) {
      throw new Error(
        "El producto no existe.",
      );
    }

    return product;
  }
}