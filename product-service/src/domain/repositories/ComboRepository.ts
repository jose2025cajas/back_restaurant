import {
  Combo,
} from "../entities/Combo.js";

export interface ComboRepository {
  findAll(): Promise<Combo[]>;

  findAllAvailable(): Promise<Combo[]>;

  findById(
    id: string,
  ): Promise<Combo | null>;

  findByCode(
    code: string,
  ): Promise<Combo | null>;

  create(
    combo: Combo,
  ): Promise<Combo>;

  update(
    combo: Combo,
  ): Promise<Combo>;

  updateAvailability(
    id: string,
    isAvailable: boolean,
  ): Promise<Combo>;

  delete(
    id: string,
  ): Promise<void>;
}