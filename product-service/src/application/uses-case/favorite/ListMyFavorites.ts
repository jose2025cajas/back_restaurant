import type { Product } from "../../../domain/entities/Product.js";
import type { FavoriteRepository } from "../../../domain/repositories/FavoriteRepository.js";

export class ListMyFavorites {
  private readonly favoriteRepository: FavoriteRepository;

  constructor(favoriteRepository: FavoriteRepository) {
    this.favoriteRepository = favoriteRepository;
  }

  async execute(profileId: string): Promise<Product[]> {
    return this.favoriteRepository.findByProfileId(profileId);
  }
}