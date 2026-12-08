import type { ComboFavoriteRepository } from "../../../domain/repositories/ComboFavoriteRepository.js";
import type { ComboRepository } from "../../../domain/repositories/ComboRepository.js";

export class AddComboFavorite {
  private readonly comboFavoriteRepository: ComboFavoriteRepository;
  private readonly comboRepository: ComboRepository;

  constructor(
    comboFavoriteRepository: ComboFavoriteRepository,
    comboRepository: ComboRepository,
  ) {
    this.comboFavoriteRepository = comboFavoriteRepository;
    this.comboRepository = comboRepository;
  }

  async execute(profileId: string, comboId: string): Promise<void> {
    const combo = await this.comboRepository.findById(comboId);

    if (!combo) {
      throw new Error("El combo no existe.");
    }

    await this.comboFavoriteRepository.add(profileId, comboId);
  }
}