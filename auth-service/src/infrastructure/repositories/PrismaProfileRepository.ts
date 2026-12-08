import type { Profile } from "../../domain/entities/Profile.js";

import type {
  CreateProfileData,
  ProfileRepository,
  UpdateProfileData,
} from "../../domain/repositories/ProfileRepository.js";

import { prisma } from "../../config/database.js";

export class PrismaProfileRepository implements ProfileRepository {
  async findById(id: string): Promise<Profile | null> {
    const profile = await prisma.profile.findUnique({
      where: {
        id,
      },
    });

    return profile;
  }

  async create(data: CreateProfileData): Promise<Profile> {
  const profile = await prisma.profile.create({
    data: {
      firstName: data.firstName,
      lastName: data.lastName,
      phone: data.phone ?? null,
      photoUrl: data.photoUrl ?? null,
      address: data.address ?? null,
      roleId: data.roleId,
    },
  });

  return profile;
}

  async update(
    id: string,
    data: UpdateProfileData,
  ): Promise<Profile> {
    const profile = await prisma.profile.update({
      where: {
        id,
      },
      data,
    });

    return profile;
  }
}