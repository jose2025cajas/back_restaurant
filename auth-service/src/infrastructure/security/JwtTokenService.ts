import jwt, {
  type JwtPayload,
  type SignOptions,
} from "jsonwebtoken";

import type {
  AccessTokenPayload,
  RefreshTokenPayload,
  TokenService,
} from "../../application/ports/TokenService.js";

import { env } from "../../config/env.js";

const JWT_ISSUER = "auth-service";
const JWT_AUDIENCE = "restaurant-api";

export class JwtTokenService
  implements TokenService {
  // ==========================================
  // GENERAR ACCESS TOKEN
  // ==========================================

  generateAccessToken(
    payload: AccessTokenPayload,
  ): string {
    const options: SignOptions = {
      expiresIn:
        env.jwtAccessExpiresIn as NonNullable<
          SignOptions["expiresIn"]
        >,

      issuer: JWT_ISSUER,
      audience: JWT_AUDIENCE,

      algorithm: "HS256",
    };

    return jwt.sign(
      {
        sub: payload.accountId,
        accountId: payload.accountId,
        profileId: payload.profileId,
        roleId: payload.roleId,
        sessionId: payload.sessionId,
        type: "access",
      },
      env.jwtAccessSecret,
      options,
    );
  }

  // ==========================================
  // GENERAR REFRESH TOKEN
  // ==========================================

  generateRefreshToken(
    payload: RefreshTokenPayload,
  ): string {
    const options: SignOptions = {
      expiresIn:
        env.jwtRefreshExpiresIn as NonNullable<
          SignOptions["expiresIn"]
        >,

      issuer: JWT_ISSUER,
      audience: JWT_AUDIENCE,

      algorithm: "HS256",
    };

    return jwt.sign(
      {
        sub: payload.accountId,
        accountId: payload.accountId,
        sessionId: payload.sessionId,
        type: "refresh",
      },
      env.jwtRefreshSecret,
      options,
    );
  }

  // ==========================================
  // VERIFICAR ACCESS TOKEN
  // ==========================================

  verifyAccessToken(
    token: string,
  ): AccessTokenPayload {
    const decoded = jwt.verify(
      token,
      env.jwtAccessSecret,
      {
        algorithms: ["HS256"],
        issuer: JWT_ISSUER,
        audience: JWT_AUDIENCE,
      },
    );

    if (
      typeof decoded === "string" ||
      !this.isJwtPayload(decoded)
    ) {
      throw new Error(
        "Payload JWT inválido",
      );
    }

    if (decoded.type !== "access") {
      throw new Error(
        "El token no es un access token",
      );
    }

    if (
      typeof decoded.sub !== "string" ||
      typeof decoded.accountId !== "string" ||
      typeof decoded.profileId !== "string" ||
      typeof decoded.roleId !== "string" ||
      typeof decoded.sessionId !== "string"
    ) {
      throw new Error(
        "Claims del access token inválidos",
      );
    }

    return {
      accountId: decoded.accountId,
      profileId: decoded.profileId,
      roleId: decoded.roleId,
      sessionId: decoded.sessionId,
    };
  }

  // ==========================================
  // VERIFICAR REFRESH TOKEN
  // ==========================================

  verifyRefreshToken(token: string): RefreshTokenPayload {
  const decoded = jwt.verify(
    token,
    env.jwtRefreshSecret,
    {
      algorithms: ["HS256"],
      issuer: JWT_ISSUER,
      audience: JWT_AUDIENCE,
    },
  );

  if (
    typeof decoded === "string" ||
    !this.isJwtPayload(decoded)
  ) {
    throw new Error("Payload JWT inválido");
  }

  if (decoded.type !== "refresh") {
    throw new Error("El token no es un refresh token");
  }

  if (
    typeof decoded.iat !== "number" ||
    typeof decoded.exp !== "number"
  ) {
    throw new Error("Claims temporales del JWT inválidos");
  }

  if (
    typeof decoded.sub !== "string" ||
    typeof decoded.accountId !== "string" ||
    typeof decoded.sessionId !== "string"
  ) {
    throw new Error("Claims del refresh token inválidos");
  }

  return {
    accountId: decoded.accountId,
    sessionId: decoded.sessionId,
  };
}

  // ==========================================
  // VALIDAR ESTRUCTURA DEL PAYLOAD
  // ==========================================

  private isJwtPayload(
    value: string | JwtPayload,
  ): value is JwtPayload {
    return (
      typeof value === "object" &&
      value !== null
    );
  }
}