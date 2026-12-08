import type { CreateProductDto } from "../../dto/product/CreateProductDto.js";
import type { UpdateProductDto } from "../../dto/product/UpdateProductDto.js";

export class ProductValidator {
  public static validateCreate(
    data: CreateProductDto,
  ): void {
    this.validateCode(data.code);
    this.validateCategoryId(data.categoryId);
    this.validateName(data.name);
    this.validatePrice(data.price);

    this.validateOptionalFields(
      data.description,
      data.imageUrl,
    );
  }

  public static validateUpdate(
    data: UpdateProductDto,
  ): void {
    if (data.code !== undefined) {
      this.validateCode(data.code);
    }

    if (data.categoryId !== undefined) {
      this.validateCategoryId(data.categoryId);
    }

    if (data.name !== undefined) {
      this.validateName(data.name);
    }

    if (data.price !== undefined) {
      this.validatePrice(data.price);
    }

    this.validateOptionalFields(
      data.description,
      data.imageUrl,
    );
  }

  private static validateCode(
    code: string,
  ): void {
    const normalizedCode = code.trim();

    if (!normalizedCode) {
      throw new Error(
        "El código del producto es obligatorio.",
      );
    }

    if (normalizedCode.length > 50) {
      throw new Error(
        "El código del producto no puede superar los 50 caracteres.",
      );
    }
  }

  private static validateCategoryId(
    categoryId: string,
  ): void {
    if (!categoryId.trim()) {
      throw new Error(
        "La categoría del producto es obligatoria.",
      );
    }
  }

  private static validateName(
    name: string,
  ): void {
    const normalizedName = name.trim();

    if (!normalizedName) {
      throw new Error(
        "El nombre del producto es obligatorio.",
      );
    }

    if (normalizedName.length > 150) {
      throw new Error(
        "El nombre del producto no puede superar los 150 caracteres.",
      );
    }
  }

  private static validatePrice(
    price: number,
  ): void {
    if (!Number.isFinite(price)) {
      throw new Error(
        "El precio del producto debe ser un número válido.",
      );
    }

    if (price < 0) {
      throw new Error(
        "El precio del producto no puede ser negativo.",
      );
    }
  }

  private static validateOptionalFields(
    description?: string | null,
    imageUrl?: string | null,
  ): void {
    if (
      description !== undefined &&
      description !== null &&
      description.length > 500
    ) {
      throw new Error(
        "La descripción del producto no puede superar los 500 caracteres.",
      );
    }

    if (
      imageUrl !== undefined &&
      imageUrl !== null &&
      imageUrl.length > 500
    ) {
      throw new Error(
        "La URL de imagen no puede superar los 500 caracteres.",
      );
    }
  }
}