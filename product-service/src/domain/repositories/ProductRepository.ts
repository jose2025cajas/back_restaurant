import {
  Product,
} from "../entities/Product.js";

export interface ProductRepository {
  findAll(): Promise<Product[]>;

  findAllAvailable(): Promise<Product[]>;

  findById(
    id: string,
  ): Promise<Product | null>;

  findByCode(
    code: string,
  ): Promise<Product | null>;

  findByCategoryId(
    categoryId: string,
  ): Promise<Product[]>;

  create(
    product: Product,
  ): Promise<Product>;

  update(
    product: Product,
  ): Promise<Product>;

  updateAvailability(
    id: string,
    isAvailable: boolean,
  ): Promise<Product>;

  delete(
    id: string,
  ): Promise<void>;
}
