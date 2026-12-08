import type { RestaurantTableRepository } from "../../domain/repositories/RestaurantTableRepository.js";
import type { TableSessionRepository } from "../../domain/repositories/TableSessionRepository.js";

export class OpenTableSessionFromQr {
  constructor(
    private readonly tableRepository: RestaurantTableRepository,
    private readonly tableSessionRepository: TableSessionRepository,
  ) {}

  async execute(tableQrToken: string) {
    const token = tableQrToken.trim();
    const table = await this.tableRepository.findByQrToken(token);

    if (!table) {
      throw new Error("El código QR no corresponde a una mesa.");
    }

    if (!table.isActive) {
      throw new Error("Esta mesa está inactiva y no puede recibir pedidos.");
    }

    const session = await this.tableSessionRepository.findOrCreateOpen(table.id);

    return {
      sessionId: session.id,
      tableId: table.id,
      tableNumber: table.number,
      sessionName: session.customerName,
      status: session.status,
      openedAt: session.openedAt,
    };
  }
}
