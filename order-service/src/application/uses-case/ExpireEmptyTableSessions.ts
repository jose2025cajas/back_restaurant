import { EMPTY_TABLE_SESSION_TTL_MS } from "../../config/tableSessionPolicy.js";
import type { TableSessionRepository } from "../../domain/repositories/TableSessionRepository.js";

export class ExpireEmptyTableSessions {
  constructor(private readonly tableSessionRepository: TableSessionRepository) {}

  execute(now = new Date()): Promise<number> {
    const cutoff = new Date(now.getTime() - EMPTY_TABLE_SESSION_TTL_MS);
    return this.tableSessionRepository.expireEmptySessions(cutoff, now);
  }
}
