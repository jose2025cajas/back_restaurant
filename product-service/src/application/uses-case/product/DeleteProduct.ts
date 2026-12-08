import type { ProductRepository } from "../../../domain/repositories/ProductRepository.js";

export class DeleteProduct {
  constructor(
    private readonly productRepository: ProductRepository,
  ) {}

  public async execute(id: string): Promise<void> {
    const product = await this.productRepository.findById(id);

    if (!product) {
      throw new Error("El producto no existe.");
    }

    await this.productRepository.delete(id);
  }
}