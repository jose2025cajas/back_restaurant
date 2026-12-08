import type { TableSessionRepository } from "../../domain/repositories/TableSessionRepository.js";

export class ListOpenTableSessions {
  constructor(
    private readonly tableSessionRepository: TableSessionRepository,
  ) {}

  execute() {
    return this.tableSessionRepository.findOpenSessions();
  }
}