export interface OrderItemProps {
  id: string;
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
}

export class OrderItem {
  private constructor(private readonly props: OrderItemProps) {}

  static create(props: OrderItemProps): OrderItem {
    if (!props.productId.trim()) {
      throw new Error("El producto es obligatorio.");
    }

    if (!props.productName.trim()) {
      throw new Error("El nombre del producto es obligatorio.");
    }

    if (!Number.isInteger(props.quantity) || props.quantity < 1) {
      throw new Error("La cantidad debe ser un entero positivo.");
    }

    if (!Number.isFinite(props.unitPrice) || props.unitPrice < 0) {
      throw new Error("El precio del producto no es válido.");
    }

    return new OrderItem({
      ...props,
      productId: props.productId.trim(),
      productName: props.productName.trim(),
      unitPrice: Math.round(props.unitPrice * 100) / 100,
    });
  }

  get id(): string {
    return this.props.id;
  }

  get productId(): string {
    return this.props.productId;
  }

  get productName(): string {
    return this.props.productName;
  }

  get quantity(): number {
    return this.props.quantity;
  }

  get unitPrice(): number {
    return this.props.unitPrice;
  }

  get lineTotal(): number {
    return Math.round(this.quantity * this.unitPrice * 100) / 100;
  }
}