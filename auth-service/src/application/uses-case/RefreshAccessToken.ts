import type { RefreshTokenDTO } from "../dto/RefreshTokenDTO.js";

import type { AccountRepository } from "../../domain/repositories/AccountRepository.js";
import type { RefreshTokenRepository } from "../../domain/repositories/RefreshTokenRepository.js";
import type { ProfileRepository } from "../../domain/repositories/ProfileRepository.js";
import type { SessionRepository } from "../../domain/repositories/SessionRepository.js";

import type { TokenHasher } from "../ports/TokenHasher.js";
import type { TokenService } from "../ports/TokenService.js";

import { UnauthorizedError } from "../../domain/errors/UnauthorizedError.js";
import { NotFoundError } from "../../domain/errors/NotFoundError.js";

export class RefreshAccessToken {
  constructor(
    private readonly refreshTokenRepository: RefreshTokenRepository,
    private readonly accountRepository: AccountRepository,
    private readonly profileRepository: ProfileRepository,
    private readonly sessionRepository: SessionRepository,
    private readonly tokenHasher: TokenHasher,
    private readonly tokenService: TokenService,
  ) {}

  async execute(data: RefreshTokenDTO) {
    const refreshToken =
      data.refreshToken?.trim();

    if (!refreshToken) {
      throw new UnauthorizedError(
        "Refresh token requerido",
      );
    }

    // ==========================================
    // BUSCAR REFRESH TOKEN
    // ==========================================

    const refreshTokenHash =
      this.tokenHasher.hash(refreshToken);

    const storedToken =
      await this.refreshTokenRepository.findByTokenHash(
        refreshTokenHash,
      );

    if (!storedToken) {
      throw new UnauthorizedError(
        "Refresh token inválido",
      );
    }

    // ==========================================
    // DETECTAR REUTILIZACIÓN
    // ==========================================

    if (storedToken.revokedAt) {
      await this.sessionRepository.revoke(
        storedToken.sessionId,
      );

      throw new UnauthorizedError(
        "Reutilización de refresh token detectada. Sesión revocada",
      );
    }

    // ==========================================
    // VALIDAR EXPIRACIÓN
    // ==========================================

    if (storedToken.expiresAt <= new Date()) {
      throw new UnauthorizedError(
        "Refresh token expirado",
      );
    }

    // ==========================================
    // VALIDAR JWT
    // ==========================================

    const payload =
      this.tokenService.verifyRefreshToken(
        refreshToken,
      );

    if (
      storedToken.accountId !==
      payload.accountId
    ) {
      throw new UnauthorizedError(
        "Refresh token inválido",
      );
    }

    if (
      storedToken.sessionId !==
      payload.sessionId
    ) {
      throw new UnauthorizedError(
        "Refresh token inválido",
      );
    }

    // ==========================================
    // BUSCAR SESIÓN
    // ==========================================

    const session =
      await this.sessionRepository.findById(
        storedToken.sessionId,
      );

    if (!session) {
      throw new UnauthorizedError(
        "Sesión no encontrada",
      );
    }

    if (session.revokedAt) {
      throw new UnauthorizedError(
        "Sesión revocada",
      );
    }

    if (session.expiresAt <= new Date()) {
      throw new UnauthorizedError(
        "Sesión expirada",
      );
    }

    // ==========================================
    // BUSCAR CUENTA
    // ==========================================

    const account =
      await this.accountRepository.findById(
        storedToken.accountId,
      );

    if (
      !account ||
      account.status !== "ACTIVE"
    ) {
      throw new UnauthorizedError(
        "Cuenta no disponible",
      );
    }

    // ==========================================
    // BUSCAR PERFIL
    // ==========================================

    const profile =
      await this.profileRepository.findById(
        account.profileId,
      );

    if (!profile) {
      throw new NotFoundError(
        "Perfil no encontrado",
      );
    }

    // ==========================================
    // NUEVO ACCESS TOKEN
    // ==========================================

    const accessToken =
      this.tokenService.generateAccessToken({
        accountId: account.id,
        profileId: profile.id,
        roleId: profile.roleId,
        sessionId: session.id,
      });

    // ==========================================
    // NUEVO REFRESH TOKEN
    // ==========================================

    const newRefreshToken =
      this.tokenService.generateRefreshToken({
        accountId: account.id,
        sessionId: session.id,
      });

    const newRefreshTokenHash =
      this.tokenHasher.hash(
        newRefreshToken,
      );

    // El nuevo refresh token no puede vivir
    // más allá de la sesión actual.
    const expiresAt = session.expiresAt;

    // ==========================================
    // ROTACIÓN ATÓMICA
    // ==========================================

    await this.refreshTokenRepository.rotate(
      storedToken.id,
      {
        accountId: account.id,
        sessionId: session.id,
        tokenHash: newRefreshTokenHash,
        expiresAt,
      },
    );

    // ==========================================
    // RESPUESTA
    // ==========================================

    return {
      accessToken,
      refreshToken: newRefreshToken,
    };
  }
}