import type { Profile } from "../../domain/entities/Profile.js";
import type { ProfileRepository } from "../../domain/repositories/ProfileRepository.js";

export interface UpdateOwnProfileData {
  firstName?: string;
  lastName?: string;
  phone?: string | null;
  address?: string | null;
}

export class UpdateProfile {
  private readonly profileRepository: ProfileRepository;

  constructor(profileRepository: ProfileRepository) {
    this.profileRepository = profileRepository;
  }

  async execute(
    profileId: string,
    data: UpdateOwnProfileData,
  ): Promise<Profile> {
    const updateData: UpdateOwnProfileData = {};

    if (data.firstName !== undefined) {
      updateData.firstName = data.firstName.trim();
    }

    if (data.lastName !== undefined) {
      updateData.lastName = data.lastName.trim();
    }

    if (data.phone !== undefined) {
      updateData.phone = data.phone?.trim() || null;
    }

    if (data.address !== undefined) {
      updateData.address = data.address?.trim() || null;
    }

    if (Object.keys(updateData).length === 0) {
      throw new Error("Envía al menos un dato para actualizar.");
    }

    return this.profileRepository.update(profileId, updateData);
  }
}