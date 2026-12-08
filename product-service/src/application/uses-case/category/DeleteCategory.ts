import type { CategoryRepository } from "../../../domain/repositories/CategoryRepository.js";

export class DeleteCategory {
  constructor(
    private readonly categoryRepository: CategoryRepository,
  ) {}

  public async execute(id: string): Promise<void> {
    const category = await this.categoryRepository.findById(id);

    if (!category) {
      throw new Error("La categoría no existe.");
    }

    await this.categoryRepository.delete(id);
  }
}