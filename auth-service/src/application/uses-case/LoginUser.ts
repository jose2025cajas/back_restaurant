import type { LoginDTO } from "../dto/LoginDTO.js";

import type { AccountRepository } from "../../domain/repositories/AccountRepository.js";
import type { ProfileRepository } from "../../domain/repositories/ProfileRepository.js";
import type { RoleRepository } from "../../domain/repositories/RoleRepository.js";
import type { RefreshTokenRepository } from "../../domain/repositories/RefreshTokenRepository.js";
import type { SessionRepository } from "../../domain/repositories/SessionRepository.js";

import type { PasswordHasher } from "../ports/PasswordHasher.js";
import type { TokenHasher } from "../ports/TokenHasher.js";
import type { TokenService } from "../ports/TokenService.js";

import { UnauthorizedError } from "../../domain/errors/UnauthorizedError.js";
import { NotFoundError } from "../../domain/errors/NotFoundError.js";

import { getRefreshTokenExpiration } from "../../config/tokenExpiration.js";

export class LoginUser {
  constructor(
    private readonly accountRepository: AccountRepository,
    private readonly profileRepository: ProfileRepository,
    private readonly roleRepository: RoleRepository,
    private readonly refreshTokenRepository: RefreshTokenRepository,
    private readonly sessionRepository: SessionRepository,
    private readonly passwordHasher: PasswordHasher,
    private readonly tokenHasher: TokenHasher,
    private readonly tokenService: TokenService,
  ) {}

  async execute(
    data: LoginDTO,
    allowedRoles?: readonly string[],
  ) {
    const email = data.email.trim().toLowerCase();

    const account =
      await this.accountRepository.findByEmail(email);

    if (!account) {
      throw new UnauthorizedError("Credenciales inválidas");
    }

    if (account.status !== "ACTIVE") {
      throw new UnauthorizedError("La cuenta no está activa");
    }

    const passwordValid =
      await this.passwordHasher.verify(
        account.passwordHash,
        data.password,
      );

    if (!passwordValid) {
      throw new UnauthorizedError("Credenciales inválidas");
    }

    const profile =
      await this.profileRepository.findById(account.profileId);

    if (!profile) {
      throw new NotFoundError("Perfil de usuario no encontrado");
    }

    const role =
      await this.roleRepository.findById(profile.roleId);

    if (!role) {
      throw new NotFoundError("Rol de usuario no encontrado");
    }

    if (
      allowedRoles &&
      !allowedRoles.includes(role.name.trim().toUpperCase())
    ) {
      throw new UnauthorizedError(
        "Esta plataforma está disponible únicamente para usuarios cliente.",
      );
    }

    // Crear sesión solo después de validar las credenciales y el rol.
    const sessionExpiresAt = getRefreshTokenExpiration();

    const session = await this.sessionRepository.create({
      accountId: account.id,
      expiresAt: sessionExpiresAt,
    });

    const accessToken =
      this.tokenService.generateAccessToken({
        accountId: account.id,
        profileId: profile.id,
        roleId: role.id,
        sessionId: session.id,
      });

    const refreshToken =
      this.tokenService.generateRefreshToken({
        accountId: account.id,
        sessionId: session.id,
      });

    const refreshTokenHash =
      this.tokenHasher.hash(refreshToken);

    await this.refreshTokenRepository.create({
      accountId: account.id,
      sessionId: session.id,
      tokenHash: refreshTokenHash,
      expiresAt: sessionExpiresAt,
    });

    return {
      accessToken,
      refreshToken,
      user: {
        accountId: account.id,
        profileId: profile.id,
        firstName: profile.firstName,
        lastName: profile.lastName,
        email: account.email,
        role: role.name,
      },
    };
  }
}