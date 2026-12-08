import { Combo } from "../../../domain/entities/Combo.js";
import type { ComboRepository } from "../../../domain/repositories/ComboRepository.js";

export class GetComboById {
  constructor(
    private readonly comboRepository: ComboRepository,
  ) {}

  public async execute(
    id: string,
  ): Promise<Combo> {
    const combo =
      await this.comboRepository.findById(id);

    if (!combo) {
      throw new Error(
        "El combo no existe.",
      );
    }

    return combo;
  }
}