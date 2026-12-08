import type { Profile } from "../entities/Profile.js";

export interface CreateProfileData {
  firstName: string;
  lastName: string;
  phone?: string | null;
  photoUrl?: string | null;
  address?: string | null;
  roleId: string;
}

export interface UpdateProfileData {
  firstName?: string;
  lastName?: string;
  phone?: string | null;
  photoUrl?: string | null;
  address?: string | null;
  roleId?: string;
}

export interface ProfileRepository {
  findById(id: string): Promise<Profile | null>;

  create(data: CreateProfileData): Promise<Profile>;

  update(
    id: string,
    data: UpdateProfileData,
  ): Promise<Profile>;
}