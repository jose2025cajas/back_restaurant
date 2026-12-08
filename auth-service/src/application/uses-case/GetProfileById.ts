import type { Profile } from "../../domain/entities/Profile.js";
import type { ProfileRepository } from "../../domain/repositories/ProfileRepository.js";

export class GetProfileById {
  constructor(
    private readonly profileRepository: ProfileRepository,
  ) {}

  async execute(profileId: string): Promise<Profile> {
    const profile =
      await this.profileRepository.findById(profileId);

    if (!profile) {
      throw new Error("El perfil no existe.");
    }

    return profile;
  }
}