import type { Category } from "./Category.js";
import type { Product } from "./Product.js";

export interface CategoryWithProducts {
  category: Category;
  products: Product[];
}