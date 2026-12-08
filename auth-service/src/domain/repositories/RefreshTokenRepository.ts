import type { RefreshToken } from "../entities/RefreshToken.js";

export interface CreateRefreshTokenData {
  accountId: string;
  sessionId: string;
  tokenHash: string;
  expiresAt: Date;
}

export interface RefreshTokenRepository {
  create(
    data: CreateRefreshTokenData,
  ): Promise<RefreshToken>;

  findByTokenHash(
    tokenHash: string,
  ): Promise<RefreshToken | null>;

  revoke(id: string): Promise<RefreshToken>;

  revokeByAccountId(
    accountId: string,
  ): Promise<void>;

  rotate(
    currentTokenId: string,
    data: CreateRefreshTokenData,
  ): Promise<RefreshToken>;
}