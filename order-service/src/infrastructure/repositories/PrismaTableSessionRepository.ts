import { Prisma } from "@prisma/client";

import { prisma } from "../../config/database.js";
import { EMPTY_TABLE_SESSION_TTL_MS } from "../../config/tableSessionPolicy.js";
import type { TableSession } from "../../domain/entities/TableSession.js";
import type {
  ClosedTableSessionSummary,
  OpenTableSessionSummary,
  QrTableSessionOrders,
  TableSessionRepository,
} from "../../domain/repositories/TableSessionRepository.js";

function toDomain(row: {
  id: string;
  tableId: string;
  customerName: string | null;
  status: "OPEN" | "CLOSED";
  openedAt: Date;
  closedAt: Date | null;
  closedByProfileId: string | null;
  paymentMethod: "ONLINE" | "CASH" | null;
  paidTotal: Prisma.Decimal | null;
}): TableSession {
  return {
    id: row.id,
    tableId: row.tableId,
    customerName: row.customerName,
    status: row.status,
    openedAt: row.openedAt,
    closedAt: row.closedAt,
    closedByProfileId: row.closedByProfileId,
    paymentMethod: row.paymentMethod,
    paidTotal: row.paidTotal === null ? null : Number(row.paidTotal),
  };
}

export class PrismaTableSessionRepository
  implements TableSessionRepository
{
  async expireEmptySessions(openedBefore: Date, closedAt: Date): Promise<number> {
    const result = await prisma.tableSession.updateMany({
      where: {
        status: "OPEN",
        openedAt: { lte: openedBefore },
        orders: { none: {} },
      },
      data: {
        status: "CLOSED",
        closedAt,
      },
    });

    return result.count;
  }

  async setCustomerNameFromQr(
    sessionId: string,
    tableQrToken: string,
    customerName: string,
  ): Promise<TableSession | null> {
    const result = await prisma.tableSession.updateMany({
      where: {
        id: sessionId,
        status: "OPEN",
        customerName: null,
        table: { qrToken: tableQrToken },
      },
      data: { customerName },
    });

    const session = await prisma.tableSession.findFirst({
      where: {
        id: sessionId,
        status: "OPEN",
        table: { qrToken: tableQrToken },
      },
    });

    if (!session) return null;

    // La primera persona que nombra la visita la identifica; una petición
    // posterior no puede sobrescribir ese nombre.
    if (result.count === 0 && !session.customerName) return null;

    return toDomain(session);
  }

  async findOrCreateOpen(tableId: string): Promise<TableSession> {
    const now = new Date();
    await this.expireEmptySessions(
      new Date(now.getTime() - EMPTY_TABLE_SESSION_TTL_MS),
      now,
    );

    const existing = await prisma.tableSession.findFirst({
      where: {
        tableId,
        status: "OPEN",
      },
      orderBy: {
        openedAt: "desc",
      },
    });

    if (existing) {
      return toDomain(existing);
    }

    try {
      const created = await prisma.tableSession.create({
        data: { tableId },
      });

      return toDomain(created);
    } catch (error) {
      // El índice único parcial evita dos sesiones abiertas por mesa.
      // Si otro pedido ganó la carrera, reutilizamos su sesión.
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === "P2002"
      ) {
        const session = await prisma.tableSession.findFirst({
          where: {
            tableId,
            status: "OPEN",
          },
          orderBy: {
            openedAt: "desc",
          },
        });

        if (session) {
          return toDomain(session);
        }
      }

      throw error;
    }
  }

  async findOpenByIdAndTable(
    sessionId: string,
    tableId: string,
  ): Promise<TableSession | null> {
    const session = await prisma.tableSession.findFirst({
      where: { id: sessionId, tableId, status: "OPEN" },
    });
    return session ? toDomain(session) : null;
  }

  async findOpenSessions(): Promise<OpenTableSessionSummary[]> {
    const sessions = await prisma.tableSession.findMany({
      where: {
        status: "OPEN",
        orders: { some: { status: { not: "CANCELLED" } } },
      },
      include: {
        table: {
          select: { number: true },
        },
        orders: {
          where: {
            status: { not: "CANCELLED" },
          },
          orderBy: { createdAt: "asc" },
          include: {
            items: {
              orderBy: { createdAt: "asc" },
            },
          },
        },
      },
      orderBy: { openedAt: "asc" },
    });

    return sessions.map((session) => {
      const orders = session.orders.map((order) => ({
        id: order.id,
        orderNumber: order.orderNumber,
        status: order.status,
        customerName: order.customerName,
        total: Number(order.total),
        items: order.items.map((item) => ({
          productName: item.productName,
          quantity: item.quantity,
          unitPrice: Number(item.unitPrice),
          lineTotal: Number(item.lineTotal),
        })),
      }));

      const totalInCents = orders.reduce(
        (sum, order) => sum + Math.round(order.total * 100),
        0,
      );

      return {
        id: session.id,
        tableId: session.tableId,
        tableNumber: session.table.number,
        customerName: session.customerName,
        openedAt: session.openedAt,
        total: totalInCents / 100,
        orders,
      };
    });
  }

  async findOrdersForQrSession(
    sessionId: string,
    tableQrToken: string,
  ): Promise<QrTableSessionOrders | null> {
    const session = await prisma.tableSession.findFirst({
      where: {
        id: sessionId,
        status: "OPEN",
        table: { qrToken: tableQrToken, isActive: true },
      },
      include: {
        table: { select: { number: true, id: true } },
        orders: {
          where: { status: { not: "CANCELLED" } },
          orderBy: { createdAt: "asc" },
          include: {
            items: { orderBy: { createdAt: "asc" } },
          },
        },
      },
    });

    if (!session) return null;

    const orders = session.orders.map((order) => ({
      id: order.id,
      orderNumber: order.orderNumber,
      status: order.status,
      customerName: order.customerName,
      total: Number(order.total),
      items: order.items.map((item) => ({
        productName: item.productName,
        quantity: item.quantity,
        unitPrice: Number(item.unitPrice),
        lineTotal: Number(item.lineTotal),
      })),
    }));
    const totalCents = orders.reduce(
      (sum, order) => sum + Math.round(order.total * 100),
      0,
    );

    return {
      sessionId: session.id,
      tableId: session.table.id,
      tableNumber: session.table.number,
      sessionName: session.customerName,
      status: "OPEN",
      openedAt: session.openedAt,
      total: totalCents / 100,
      orders,
    };
  }

  async closeWithCash(
    sessionId: string,
    closedByProfileId: string,
  ): Promise<ClosedTableSessionSummary> {
    return prisma.$transaction(async (transaction) => {
      const session = await transaction.tableSession.findUnique({
        where: { id: sessionId },
        include: {
          table: {
            select: { number: true },
          },
          orders: {
            where: {
              status: { not: "CANCELLED" },
            },
            select: {
              total: true,
            },
          },
        },
      });

      if (!session) {
        throw new Error("La sesión de mesa no existe.");
      }

      if (session.status !== "OPEN") {
        throw new Error("La sesión de mesa ya está cerrada.");
      }

      if (session.orders.length === 0) {
        throw new Error("No se puede cobrar una sesión sin pedidos.");
      }

      const totalInCents = session.orders.reduce(
        (sum, order) =>
          sum + Math.round(Number(order.total) * 100),
        0,
      );
      const paidTotal = totalInCents / 100;
      const closedAt = new Date();

      // Actualización condicional: solo una petición puede cerrar la sesión.
      const result = await transaction.tableSession.updateMany({
        where: {
          id: sessionId,
          status: "OPEN",
        },
        data: {
          status: "CLOSED",
          closedAt,
          closedByProfileId,
          paymentMethod: "CASH",
          paidTotal,
        },
      });

      if (result.count !== 1) {
        throw new Error("La sesión ya fue cerrada por otra operación.");
      }

      await transaction.order.updateMany({
        where: {
          tableSessionId: sessionId,
          status: { not: "CANCELLED" },
        },
        data: {
          paymentMethod: "CASH",
          paymentStatus: "PAID",
        },
      });

      return {
        id: session.id,
        tableId: session.tableId,
        tableNumber: session.table.number,
        status: "CLOSED",
        openedAt: session.openedAt,
        closedAt,
        closedByProfileId,
        paymentMethod: "CASH",
        paidTotal,
      };
    });
  }
}
