import { Combo } from "../../../domain/entities/Combo.js";
import type { ComboRepository } from "../../../domain/repositories/ComboRepository.js";

export class ListCombos {
  constructor(
    private readonly comboRepository: ComboRepository,
  ) {}

  public async execute(): Promise<Combo[]> {
    return this.comboRepository.findAll();
  }
}