import type { CreateCategoryDto } from "../../dto/category/CreateCategoryDto.js";
import type { UpdateCategoryDto } from "../../dto/category/UpdateCategoryDto.js";

export class CategoryValidator {
  public static validateCreate(
    data: CreateCategoryDto,
  ): void {
    this.validateName(data.name);

    if (
      data.description !== undefined &&
      data.description !== null
    ) {
      if (data.description.length > 255) {
        throw new Error(
          "La descripción de la categoría no puede superar los 255 caracteres.",
        );
      }
    }

    if (
      data.imageUrl !== undefined &&
      data.imageUrl !== null &&
      data.imageUrl.length > 500
    ) {
      throw new Error(
        "La URL de imagen no puede superar los 500 caracteres.",
      );
    }
  }

  public static validateUpdate(
    data: UpdateCategoryDto,
  ): void {
    if (data.name !== undefined) {
      this.validateName(data.name);
    }

    if (
      data.description !== undefined &&
      data.description !== null &&
      data.description.length > 255
    ) {
      throw new Error(
        "La descripción de la categoría no puede superar los 255 caracteres.",
      );
    }

    if (
      data.imageUrl !== undefined &&
      data.imageUrl !== null &&
      data.imageUrl.length > 500
    ) {
      throw new Error(
        "La URL de imagen no puede superar los 500 caracteres.",
      );
    }
  }

  private static validateName(
    name: string,
  ): void {
    const normalizedName = name.trim();

    if (!normalizedName) {
      throw new Error(
        "El nombre de la categoría es obligatorio.",
      );
    }

    if (normalizedName.length > 100) {
      throw new Error(
        "El nombre de la categoría no puede superar los 100 caracteres.",
      );
    }
  }
}