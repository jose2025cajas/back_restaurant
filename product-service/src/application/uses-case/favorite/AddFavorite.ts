import type { FavoriteRepository } from "../../../domain/repositories/FavoriteRepository.js";
import type { ProductRepository } from "../../../domain/repositories/ProductRepository.js";

export class AddFavorite {
  private readonly favoriteRepository: FavoriteRepository;
  private readonly productRepository: ProductRepository;

  constructor(
    favoriteRepository: FavoriteRepository,
    productRepository: ProductRepository,
  ) {
    this.favoriteRepository = favoriteRepository;
    this.productRepository = productRepository;
  }

  async execute(profileId: string, productId: string): Promise<void> {
    const product = await this.productRepository.findById(productId);

    if (!product) {
      throw new Error("El producto no existe.");
    }

    await this.favoriteRepository.add(profileId, productId);
  }
}