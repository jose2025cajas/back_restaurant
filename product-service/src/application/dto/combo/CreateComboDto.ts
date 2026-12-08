import type { ComboProductDto } from "./ComboProductDto.js";

export interface CreateComboDto {
  code: string;
  name: string;
  description?: string | null;
  price: number;
  imageUrl?: string | null;
  products: ComboProductDto[];
}