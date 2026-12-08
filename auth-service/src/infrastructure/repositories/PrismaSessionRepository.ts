import { prisma } from "../../config/database.js";
import type { Session } from "../../domain/entities/Session.js";
import type {
  CreateSessionData,
  SessionRepository,
} from "../../domain/repositories/SessionRepository.js";

export class PrismaSessionRepository
  implements SessionRepository
{
  async create(
    data: CreateSessionData,
  ): Promise<Session> {
    return prisma.session.create({
      data: {
        accountId: data.accountId,
        expiresAt: data.expiresAt,
      },
    });
  }

  async findById(
    id: string,
  ): Promise<Session | null> {
    return prisma.session.findUnique({
      where: {
        id,
      },
    });
  }

  async revoke(
    id: string,
  ): Promise<Session> {
    return prisma.session.update({
      where: {
        id,
      },
      data: {
        revokedAt: new Date(),
      },
    });
  }
}