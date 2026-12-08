import type { CreateCategoryDto } from "../../dto/category/CreateCategoryDto.js";
import { CategoryValidator } from "../../validators/category/CategoryValidator.js";
import { Category } from "../../../domain/entities/Category.js";
import type { CategoryRepository } from "../../../domain/repositories/CategoryRepository.js";

export class CreateCategory {
  constructor(
    private readonly categoryRepository: CategoryRepository,
  ) {}

  public async execute(
    data: CreateCategoryDto,
  ): Promise<Category> {
    CategoryValidator.validateCreate(data);

    const normalizedName = data.name.trim();

    const existingCategory =
      await this.categoryRepository.findByName(
        normalizedName,
      );

    if (existingCategory) {
      throw new Error(
        "Ya existe una categoría con ese nombre.",
      );
    }

    const category = Category.create({
      id: crypto.randomUUID(),
      name: normalizedName,
      description: data.description ?? null,
      imageUrl: data.imageUrl ?? null,
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    return this.categoryRepository.create(category);
  }
}