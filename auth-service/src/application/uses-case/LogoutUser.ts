import type { SessionRepository } from "../../domain/repositories/SessionRepository.js";

import { UnauthorizedError } from "../../domain/errors/UnauthorizedError.js";

export class LogoutUser {
  constructor(
    private readonly sessionRepository: SessionRepository,
  ) {}

  async execute(sessionId: string): Promise<void> {
    if (!sessionId) {
      throw new UnauthorizedError(
        "Sesión no identificada",
      );
    }

    const session =
      await this.sessionRepository.findById(
        sessionId,
      );

    if (!session) {
      throw new UnauthorizedError(
        "Sesión no encontrada",
      );
    }

    if (session.revokedAt) {
      return;
    }

    await this.sessionRepository.revoke(
      sessionId,
    );
  }
}