import type { RegisterDTO } from "../dto/RegisterDTO.js";
import type { RoleRepository } from "../../domain/repositories/RoleRepository.js";
import type { ProfileRepository } from "../../domain/repositories/ProfileRepository.js";
import type { AccountRepository } from "../../domain/repositories/AccountRepository.js";
import type { PasswordHasher } from "../ports/PasswordHasher.js";
import { ConflictError } from "../../domain/errors/ConflictError.js";
import { NotFoundError } from "../../domain/errors/NotFoundError.js";



export class RegisterUser {
  constructor(
    private readonly roleRepository: RoleRepository,
    private readonly profileRepository: ProfileRepository,
    private readonly accountRepository: AccountRepository,
    private readonly passwordHasher: PasswordHasher,
  ) {}

  async execute(data: RegisterDTO) {
    const email = data.email.trim().toLowerCase();

    const existingAccount =
      await this.accountRepository.findByEmail(email);

    if (existingAccount) {
      throw new ConflictError("El correo electrónico ya está registrado");
    }

    const clientRole =
      await this.roleRepository.findByName("CLIENTE");

    if (!clientRole) {
      throw new NotFoundError(
        "El rol CLIENTE no está configurado en el sistema",
      );
    }

    const passwordHash =
      await this.passwordHasher.hash(data.password);

    const profile = await this.profileRepository.create({
      firstName: data.firstName.trim(),
      lastName: data.lastName.trim(),
      phone: data.phone?.trim() ?? null,
      photoUrl: data.photoUrl?.trim() ?? null,
      address: data.address?.trim() ?? null,
      roleId: clientRole.id,
    });

    const account = await this.accountRepository.create({
      profileId: profile.id,
      email,
      passwordHash,
      status: "ACTIVE",
      emailVerified: false,
    });

    return {
      profile,
      account: {
        id: account.id,
        email: account.email,
        status: account.status,
        emailVerified: account.emailVerified,
      },
    };
  }
}   