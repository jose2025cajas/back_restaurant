import { prisma } from "../../config/database.js";

import type { RefreshToken } from "../../domain/entities/RefreshToken.js";

import type {
  CreateRefreshTokenData,
  RefreshTokenRepository,
} from "../../domain/repositories/RefreshTokenRepository.js";

export class PrismaRefreshTokenRepository
  implements RefreshTokenRepository
{
  async create(
    data: CreateRefreshTokenData,
  ): Promise<RefreshToken> {
    return prisma.refreshToken.create({
      data: {
        accountId: data.accountId,
        sessionId: data.sessionId,
        tokenHash: data.tokenHash,
        expiresAt: data.expiresAt,
      },
    });
  }

  async findByTokenHash(
    tokenHash: string,
  ): Promise<RefreshToken | null> {
    return prisma.refreshToken.findUnique({
      where: {
        tokenHash,
      },
    });
  }

  async revoke(
    id: string,
  ): Promise<RefreshToken> {
    return prisma.refreshToken.update({
      where: {
        id,
      },
      data: {
        revokedAt: new Date(),
      },
    });
  }

  async revokeByAccountId(
    accountId: string,
  ): Promise<void> {
    await prisma.refreshToken.updateMany({
      where: {
        accountId,
        revokedAt: null,
      },
      data: {
        revokedAt: new Date(),
      },
    });
  }

  async rotate(
    currentTokenId: string,
    data: CreateRefreshTokenData,
  ): Promise<RefreshToken> {
    return prisma.$transaction(async (tx) => {
      await tx.refreshToken.update({
        where: {
          id: currentTokenId,
        },
        data: {
          revokedAt: new Date(),
        },
      });

      return tx.refreshToken.create({
        data: {
          accountId: data.accountId,
          sessionId: data.sessionId,
          tokenHash: data.tokenHash,
          expiresAt: data.expiresAt,
        },
      });
    });
  }
}