import type { UpdateCategoryDto } from "../../dto/category/UpdateCategoryDto.js";
import { CategoryValidator } from "../../validators/category/CategoryValidator.js";
import { Category } from "../../../domain/entities/Category.js";
import type { CategoryRepository } from "../../../domain/repositories/CategoryRepository.js";

export class UpdateCategory {
  constructor(
    private readonly categoryRepository: CategoryRepository,
  ) {}

  public async execute(
    id: string,
    data: UpdateCategoryDto,
  ): Promise<Category> {
    CategoryValidator.validateUpdate(data);

    const category =
      await this.categoryRepository.findById(id);

    if (!category) {
      throw new Error(
        "La categoría no existe.",
      );
    }

    if (data.name !== undefined) {
      const normalizedName = data.name.trim();

      const existingCategory =
        await this.categoryRepository.findByName(
          normalizedName,
        );

      if (
        existingCategory &&
        existingCategory.id !== category.id
      ) {
        throw new Error(
          "Ya existe una categoría con ese nombre.",
        );
      }
    }

    const updatedCategory = Category.create({
      id: category.id,

      name:
        data.name !== undefined
          ? data.name.trim()
          : category.name,

      description:
        data.description !== undefined
          ? data.description
          : category.description,

      imageUrl:
        data.imageUrl !== undefined
          ? data.imageUrl
          : category.imageUrl,

      isActive:
        data.isActive !== undefined
          ? data.isActive
          : category.isActive,

      createdAt: category.createdAt,
      updatedAt: new Date(),
    });

    return this.categoryRepository.update(
      updatedCategory,
    );
  }
}