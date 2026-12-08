export interface ComboProductProps {
  id: string;
  comboId: string;
  productId: string;
  quantity: number;
}

export class ComboProduct {
  private readonly props: ComboProductProps;

  private constructor(
    props: ComboProductProps,
  ) {
    this.props = props;
  }

  public static create(
    props: ComboProductProps,
  ): ComboProduct {
    ComboProduct.validateId(
      props.comboId,
      "El combo es obligatorio.",
    );

    ComboProduct.validateId(
      props.productId,
      "El producto es obligatorio.",
    );

    ComboProduct.validateQuantity(
      props.quantity,
    );

    return new ComboProduct({
      ...props,
    });
  }

  private static validateId(
    value: string,
    message: string,
  ): void {
    if (!value || !value.trim()) {
      throw new Error(message);
    }
  }

  private static validateQuantity(
    quantity: number,
  ): void {
    if (!Number.isInteger(quantity)) {
      throw new Error(
        "La cantidad debe ser un número entero.",
      );
    }

    if (quantity <= 0) {
      throw new Error(
        "La cantidad debe ser mayor que cero.",
      );
    }
  }

  public get id(): string {
    return this.props.id;
  }

  public get comboId(): string {
    return this.props.comboId;
  }

  public get productId(): string {
    return this.props.productId;
  }

  public get quantity(): number {
    return this.props.quantity;
  }
}