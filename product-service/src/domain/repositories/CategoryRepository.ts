import {
  Category,
} from "../entities/Category.js";
import type { CategoryWithProducts } from "../entities/CategoryWithProducts.js";

export interface CategoryRepository {
  findAll(): Promise<Category[]>;

  findAllWithProducts(): Promise<CategoryWithProducts[]>;

  findById(
    id: string,
  ): Promise<Category | null>;

  findByName(
    name: string,
  ): Promise<Category | null>;

  create(
    category: Category,
  ): Promise<Category>;

  update(
    category: Category,
  ): Promise<Category>;

  delete(
    id: string,
  ): Promise<void>;
}