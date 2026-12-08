import { Category } from "../../../domain/entities/Category.js";
import type { CategoryRepository } from "../../../domain/repositories/CategoryRepository.js";

export class GetCategoryById {
  constructor(
    private readonly categoryRepository: CategoryRepository,
  ) {}

  public async execute(
    id: string,
  ): Promise<Category> {
    const category =
      await this.categoryRepository.findById(id);

    if (!category) {
      throw new Error(
        "La categoría no existe.",
      );
    }

    return category;
  }
}