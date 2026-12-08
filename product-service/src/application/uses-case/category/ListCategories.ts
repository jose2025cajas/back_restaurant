import { Category } from "../../../domain/entities/Category.js";
import type { CategoryRepository } from "../../../domain/repositories/CategoryRepository.js";

export class ListCategories {
  constructor(
    private readonly categoryRepository: CategoryRepository,
  ) {}

  public async execute(): Promise<Category[]> {
    return this.categoryRepository.findAll();
  }
}