import type { CategoryWithProducts } from "../../../domain/entities/CategoryWithProducts.js";
import type { CategoryRepository } from "../../../domain/repositories/CategoryRepository.js";

export class ListCategoriesWithProducts {
  private readonly categoryRepository: CategoryRepository;

  constructor(categoryRepository: CategoryRepository) {
    this.categoryRepository = categoryRepository;
  }

  async execute(): Promise<CategoryWithProducts[]> {
    return this.categoryRepository.findAllWithProducts();
  }
}