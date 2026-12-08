import { Product } from "../../../domain/entities/Product.js";
import type { ProductRepository } from "../../../domain/repositories/ProductRepository.js";

export class ChangeProductAvailability {
  constructor(
    private readonly productRepository: ProductRepository,
  ) {}

  public async execute(
    id: string,
    isAvailable: boolean,
  ): Promise<Product> {
    const product =
      await this.productRepository.findById(id);

    if (!product) {
      throw new Error(
        "El producto no existe.",
      );
    }

    return this.productRepository.updateAvailability(
      id,
      isAvailable,
    );
  }
}