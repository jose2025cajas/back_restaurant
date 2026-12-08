import type { TableSessionRepository } from "../../domain/repositories/TableSessionRepository.js";

export class GetTableSessionOrdersFromQr {
  constructor(private readonly sessions: TableSessionRepository) {}

  async execute(sessionId: string, tableQrToken: string) {
    const session = await this.sessions.findOrdersForQrSession(
      sessionId,
      tableQrToken.trim(),
    );
    if (!session) {
      throw new Error("La sesión está cerrada o no corresponde a este QR.");
    }
    return session;
  }
}
