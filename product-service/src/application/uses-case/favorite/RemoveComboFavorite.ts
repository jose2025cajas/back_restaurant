import type { ComboFavoriteRepository } from "../../../domain/repositories/ComboFavoriteRepository.js";

export class RemoveComboFavorite {
  private readonly comboFavoriteRepository: ComboFavoriteRepository;

  constructor(comboFavoriteRepository: ComboFavoriteRepository) {
    this.comboFavoriteRepository = comboFavoriteRepository;
  }

  async execute(profileId: string, comboId: string): Promise<void> {
    await this.comboFavoriteRepository.remove(profileId, comboId);
  }
}