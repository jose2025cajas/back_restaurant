import type { FavoriteRepository } from "../../../domain/repositories/FavoriteRepository.js";

export class RemoveFavorite {
  private readonly favoriteRepository: FavoriteRepository;

  constructor(favoriteRepository: FavoriteRepository) {
    this.favoriteRepository = favoriteRepository;
  }

  async execute(profileId: string, productId: string): Promise<void> {
    await this.favoriteRepository.remove(profileId, productId);
  }
}