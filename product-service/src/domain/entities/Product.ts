export interface ProductProps {
  id: string;
  code: string;
  categoryId: string;
  name: string;
  description?: string | null | undefined;
  price: number;
  imageUrl?: string | null | undefined;
  isAvailable: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export class Product {
  private readonly props: ProductProps;

  private constructor(props: ProductProps) {
    this.props = props;
  }

  public static create(
    props: ProductProps,
  ): Product {
    Product.validateCode(props.code);
    Product.validateName(props.name);
    Product.validateCategoryId(props.categoryId);
    Product.validatePrice(props.price);

    return new Product({
      ...props,
      code: props.code.trim(),
      name: props.name.trim(),
    });
  }

  private static validateCode(
    code: string,
  ): void {
    if (!code || !code.trim()) {
      throw new Error(
        "El código del producto es obligatorio.",
      );
    }

    if (code.trim().length > 50) {
      throw new Error(
        "El código del producto no puede superar los 50 caracteres.",
      );
    }
  }

  private static validateName(
    name: string,
  ): void {
    if (!name || !name.trim()) {
      throw new Error(
        "El nombre del producto es obligatorio.",
      );
    }

    if (name.trim().length > 150) {
      throw new Error(
        "El nombre del producto no puede superar los 150 caracteres.",
      );
    }
  }

  private static validateCategoryId(
    categoryId: string,
  ): void {
    if (!categoryId || !categoryId.trim()) {
      throw new Error(
        "La categoría del producto es obligatoria.",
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

  public get id(): string {
    return this.props.id;
  }

  public get code(): string {
    return this.props.code;
  }

  public get categoryId(): string {
    return this.props.categoryId;
  }

  public get name(): string {
    return this.props.name;
  }

  public get description(): string | null | undefined {
    return this.props.description;
  }

  public get price(): number {
    return this.props.price;
  }

  public get imageUrl(): string | null | undefined {
    return this.props.imageUrl;
  }

  public get isAvailable(): boolean {
    return this.props.isAvailable;
  }

  public get createdAt(): Date {
    return this.props.createdAt;
  }

  public get updatedAt(): Date {
    return this.props.updatedAt;
  }
}