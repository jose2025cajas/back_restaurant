import type { ComboProductDto } from "./ComboProductDto.js";

export interface UpdateComboDto {
  code?: string;
  name?: string;
  description?: string | null;
  price?: number;
  imageUrl?: string | null;
  isAvailable?: boolean;
  products?: ComboProductDto[];
}