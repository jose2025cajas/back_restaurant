import { Product } from "../../../domain/entities/Product.js";
import type { ProductRepository } from "../../../domain/repositories/ProductRepository.js";

export class ListProducts {
  constructor(
    private readonly productRepository: ProductRepository,
  ) {}

  public async execute(): Promise<Product[]> {
    return this.productRepository.findAll();
  }
}