export interface CategoryProps {
  id: string;
  name: string;
  description: string | null;
  imageUrl: string | null;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export class Category {
  private readonly props: CategoryProps;

  private constructor(props: CategoryProps) {
    this.props = props;
  }

  public static create(
    props: CategoryProps,
  ): Category {
    Category.validateName(props.name);

    return new Category({
      ...props,
      name: props.name.trim(),
    });
  }

  private static validateName(
    name: string,
  ): void {
    if (!name || !name.trim()) {
      throw new Error(
        "El nombre de la categoría es obligatorio.",
      );
    }

    if (name.trim().length > 100) {
      throw new Error(
        "El nombre de la categoría no puede superar los 100 caracteres.",
      );
    }
  }

  public get id(): string {
    return this.props.id;
  }

  public get name(): string {
    return this.props.name;
  }

  public get description(): string | null {
    return this.props.description;
  }

  public get imageUrl(): string | null {
    return this.props.imageUrl;
  }

  public get isActive(): boolean {
    return this.props.isActive;
  }

  public get createdAt(): Date {
    return this.props.createdAt;
  }

  public get updatedAt(): Date {
    return this.props.updatedAt;
  }
}