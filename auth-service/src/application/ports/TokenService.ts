export type TokenType =
  | "access"
  | "refresh";

export interface AccessTokenPayload {
  accountId: string;
  profileId: string;
  roleId: string;
  sessionId: string;
}

export interface RefreshTokenPayload {
  accountId: string;
  sessionId: string;
}

export interface TokenClaims {
  sub: string;
  type: TokenType;
  iat: number;
  exp: number;
  iss: string;
  aud: string;
}

export interface TokenService {
  generateAccessToken(
    payload: AccessTokenPayload,
  ): string;

  generateRefreshToken(
    payload: RefreshTokenPayload,
  ): string;

  verifyAccessToken(
    token: string,
  ): AccessTokenPayload;

  verifyRefreshToken(
    token: string,
  ): RefreshTokenPayload;
}