import type { ClosedTableSessionSummary } from "../../domain/repositories/TableSessionRepository.js";
import type { TableSessionRepository } from "../../domain/repositories/TableSessionRepository.js";

export class CloseTableSessionWithCash {
  constructor(
    private readonly tableSessionRepository: TableSessionRepository,
  ) {}

  execute(
    sessionId: string,
    closedByProfileId: string,
  ): Promise<ClosedTableSessionSummary> {
    if (!sessionId.trim()) {
      throw new Error("El ID de la sesión es obligatorio.");
    }

    if (!closedByProfileId.trim()) {
      throw new Error("No se identificó al cajero.");
    }

    return this.tableSessionRepository.closeWithCash(
      sessionId,
      closedByProfileId,
    );
  }
}