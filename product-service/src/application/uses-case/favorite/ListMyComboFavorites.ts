import type { Combo } from "../../../domain/entities/Combo.js";
import type { ComboFavoriteRepository } from "../../../domain/repositories/ComboFavoriteRepository.js";

export class ListMyComboFavorites {
  private readonly comboFavoriteRepository: ComboFavoriteRepository;

  constructor(comboFavoriteRepository: ComboFavoriteRepository) {
    this.comboFavoriteRepository = comboFavoriteRepository;
  }

  async execute(profileId: string): Promise<Combo[]> {
    return this.comboFavoriteRepository.findByProfileId(profileId);
  }
}