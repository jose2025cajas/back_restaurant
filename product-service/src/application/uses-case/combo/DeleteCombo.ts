import type { ComboRepository } from "../../../domain/repositories/ComboRepository.js";

export class DeleteCombo {
  constructor(
    private readonly comboRepository: ComboRepository,
  ) {}

  public async execute(id: string): Promise<void> {
    const combo = await this.comboRepository.findById(id);

    if (!combo) {
      throw new Error("El combo no existe.");
    }

    await this.comboRepository.delete(id);
  }
}