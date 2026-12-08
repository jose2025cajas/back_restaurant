import type { Product } from "../entities/Product.js";

export interface FavoriteRepository {
  findByProfileId(profileId: string): Promise<Product[]>;
  add(profileId: string, productId: string): Promise<void>;
  remove(profileId: string, productId: string): Promise<void>;
}