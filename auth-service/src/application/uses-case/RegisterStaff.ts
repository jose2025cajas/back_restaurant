import type { RegisterStaffDTO } from "../dto/RegisterStaffDTO.js";
import type { RoleRepository } from "../../domain/repositories/RoleRepository.js";
import type { ProfileRepository } from "../../domain/repositories/ProfileRepository.js";
import type { AccountRepository } from "../../domain/repositories/AccountRepository.js";
import type { PasswordHasher } from "../ports/PasswordHasher.js";
import { ConflictError } from "../../domain/errors/ConflictError.js";
import { NotFoundError } from "../../domain/errors/NotFoundError.js";

/** Creates staff accounts for the roles explicitly allowed by the validator. */
export class RegisterStaff {
  constructor(
    private readonly roleRepository: RoleRepository,
    private readonly profileRepository: ProfileRepository,
    private readonly accountRepository: AccountRepository,
    private readonly passwordHasher: PasswordHasher,
  ) {}

  async execute(data: RegisterStaffDTO) {
    const email = data.email.trim().toLowerCase();
    const existingAccount = await this.accountRepository.findByEmail(email);

    if (existingAccount) {
      throw new ConflictError("El correo electrónico ya está registrado");
    }

    const staffRole = await this.roleRepository.findByName(data.role);
    if (!staffRole) {
      throw new NotFoundError(`El rol ${data.role} no está configurado en el sistema`);
    }

    const passwordHash = await this.passwordHasher.hash(data.password);
    const profile = await this.profileRepository.create({
      firstName: data.firstName.trim(),
      lastName: data.lastName.trim(),
      phone: data.phone?.trim() || null,
      photoUrl: data.photoUrl?.trim() || null,
      address: data.address?.trim() || null,
      roleId: staffRole.id,
    });

    const account = await this.accountRepository.create({
      profileId: profile.id,
      email,
      passwordHash,
      status: "ACTIVE",
      emailVerified: false,
    });

    return {
      profile: {
        id: profile.id,
        firstName: profile.firstName,
        lastName: profile.lastName,
        phone: profile.phone ?? null,
      },
      account: {
        id: account.id,
        email: account.email,
        status: account.status,
      },
      role: staffRole.name,
    };
  }
}
