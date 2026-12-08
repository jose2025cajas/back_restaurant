import type { Combo } from "../entities/Combo.js";

export interface ComboFavoriteRepository {
  findByProfileId(profileId: string): Promise<Combo[]>;
  add(profileId: string, comboId: string): Promise<void>;
  remove(profileId: string, comboId: string): Promise<void>;
}