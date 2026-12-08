import type { RestaurantTableRepository } from "../../domain/repositories/RestaurantTableRepository.js";
import type { TableSessionRepository } from "../../domain/repositories/TableSessionRepository.js";

export class SetTableSessionNameFromQr {
  constructor(
    private readonly tableRepository: RestaurantTableRepository,
    private readonly tableSessionRepository: TableSessionRepository,
  ) {}

  async execute(input: {
    sessionId: string;
    tableQrToken: string;
    customerName: string;
  }) {
    const customerName = input.customerName.trim();
    if (customerName.length < 2 || customerName.length > 150) {
      throw new Error("El nombre debe tener entre 2 y 150 caracteres.");
    }

    const table = await this.tableRepository.findByQrToken(
      input.tableQrToken.trim(),
    );
    if (!table || !table.isActive) {
      throw new Error("El QR no corresponde a una mesa activa.");
    }

    const session = await this.tableSessionRepository.setCustomerNameFromQr(
      input.sessionId,
      input.tableQrToken.trim(),
      customerName,
    );
    if (!session) {
      throw new Error("La sesión no existe, ya se cerró o no corresponde a este QR.");
    }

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
