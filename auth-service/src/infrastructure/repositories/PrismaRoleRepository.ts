import type { Role } from "../../domain/entities/Role.js";
import type { RoleRepository } from "../../domain/repositories/RoleRepository.js";
import { prisma } from "../../config/database.js";

export class PrismaRoleRepository implements RoleRepository {
  async findById(id: string): Promise<Role | null> {
    const role = await prisma.role.findUnique({
      where: {
        id,
      },
    });

    return role;
  }

  async findByName(name: string): Promise<Role | null> {
    const role = await prisma.role.findUnique({
      where: {
        name,
      },
    });

    return role;
  }
}