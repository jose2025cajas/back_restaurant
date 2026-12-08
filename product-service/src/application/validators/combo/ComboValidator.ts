import type { CreateComboDto } from "../../dto/combo/CreateComboDto.js";
import type { UpdateComboDto } from "../../dto/combo/UpdateComboDto.js";

export class ComboValidator {
  public static validateCreate(
    data: CreateComboDto,
  ): void {
    this.validateCode(data.code);
    this.validateName(data.name);
    this.validatePrice(data.price);
    this.validateProducts(data.products);

    this.validateOptionalFields(
      data.description,
      data.imageUrl,
    );
  }

  public static validateUpdate(
    data: UpdateComboDto,
  ): void {
    if (data.code !== undefined) {
      this.validateCode(data.code);
    }

    if (data.name !== undefined) {
      this.validateName(data.name);
    }

    if (data.price !== undefined) {
      this.validatePrice(data.price);
    }

    if (data.products !== undefined) {
      this.validateProducts(data.products);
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
        "El código del combo es obligatorio.",
      );
    }

    if (normalizedCode.length > 50) {
      throw new Error(
        "El código del combo no puede superar los 50 caracteres.",
      );
    }
  }

  private static validateName(
    name: string,
  ): void {
    const normalizedName = name.trim();

    if (!normalizedName) {
      throw new Error(
        "El nombre del combo es obligatorio.",
      );
    }

    if (normalizedName.length > 150) {
      throw new Error(
        "El nombre del combo no puede superar los 150 caracteres.",
      );
    }
  }

  private static validatePrice(
    price: number,
  ): void {
    if (!Number.isFinite(price)) {
      throw new Error(
        "El precio del combo debe ser un número válido.",
      );
    }

    if (price < 0) {
      throw new Error(
        "El precio del combo no puede ser negativo.",
      );
    }
  }

  private static validateProducts(
    products: {
      productId: string;
      quantity: number;
    }[],
  ): void {
    if (!products || products.length === 0) {
      throw new Error(
        "El combo debe contener al menos un producto.",
      );
    }

    const productIds = new Set<string>();

    for (const product of products) {
      if (!product.productId.trim()) {
        throw new Error(
          "El producto del combo es obligatorio.",
        );
      }

      if (
        !Number.isInteger(product.quantity) ||
        product.quantity <= 0
      ) {
        throw new Error(
          "La cantidad de productos del combo debe ser un entero mayor que cero.",
        );
      }

      if (productIds.has(product.productId)) {
        throw new Error(
          "No se puede repetir un producto dentro del combo.",
        );
      }

      productIds.add(product.productId);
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
        "La descripción del combo no puede superar los 500 caracteres.",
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