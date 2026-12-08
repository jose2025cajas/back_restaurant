import {
  ComboProduct,
} from "./ComboProduct.js";

export interface ComboProps {
  id: string;
  code: string;
  name: string;
  description?: string | null | undefined;
  price: number;
  imageUrl?: string | null | undefined;
  isAvailable: boolean;
  createdAt: Date;
  updatedAt: Date;
  products: ComboProduct[];
}

export class Combo {
  private  props: ComboProps;

  private constructor(props: ComboProps) {
    this.props = props;
  }

  public static create(
    props: ComboProps,
  ): Combo {
    Combo.validateCode(props.code);
    Combo.validateName(props.name);
    Combo.validatePrice(props.price);

    return new Combo({
      ...props,
      code: props.code.trim(),
      name: props.name.trim(),
      products: [...props.products],
    });
  }

  private static validateCode(
    code: string,
  ): void {
    if (!code || !code.trim()) {
      throw new Error(
        "El código del combo es obligatorio.",
      );
    }

    if (code.trim().length > 50) {
      throw new Error(
        "El código del combo no puede superar los 50 caracteres.",
      );
    }
  }

  private static validateName(
    name: string,
  ): void {
    if (!name || !name.trim()) {
      throw new Error(
        "El nombre del combo es obligatorio.",
      );
    }

    if (name.trim().length > 150) {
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

  public get id(): string {
    return this.props.id;
  }

  public get code(): string {
    return this.props.code;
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

  public get products(): ComboProduct[] {
    return [...this.props.products];
  }

  public get createdAt(): Date {
    return this.props.createdAt;
  }

  public get updatedAt(): Date {
    return this.props.updatedAt;
  }

  public addProduct(
    comboProduct: ComboProduct,
  ): void {
    const exists = this.props.products.some(
      (product) =>
        product.productId ===
        comboProduct.productId,
    );

    if (exists) {
      throw new Error(
        "El producto ya existe dentro del combo.",
      );
    }

    this.props.products.push(comboProduct);
  }

  public removeProduct(
    productId: string,
  ): void {
    this.props.products =
      this.props.products.filter(
        (product) =>
          product.productId !== productId,
      );
  }
}