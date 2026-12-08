import type { TableSession } from "../entities/TableSession.js";

export interface OpenTableSessionSummary {
  id: string;
  tableId: string;
  tableNumber: number;
  customerName: string | null;
  openedAt: Date;
  total: number;
  orders: {
    id: string;
    orderNumber: string;
    status: string;
    customerName: string;
    total: number;
    items: {
      productName: string;
      quantity: number;
      unitPrice: number;
      lineTotal: number;
    }[];
  }[];
}

export interface ClosedTableSessionSummary {
  id: string;
  tableId: string;
  tableNumber: number;
  status: "CLOSED";
  openedAt: Date;
  closedAt: Date;
  closedByProfileId: string;
  paymentMethod: "CASH";
  paidTotal: number;
}

export interface QrTableSessionOrders {
  sessionId: string;
  tableId: string;
  tableNumber: number;
  sessionName: string | null;
  status: "OPEN";
  openedAt: Date;
  total: number;
  orders: OpenTableSessionSummary["orders"];
}

export interface TableSessionRepository {
  findOrCreateOpen(tableId: string): Promise<TableSession>;

  findOpenByIdAndTable(sessionId: string, tableId: string): Promise<TableSession | null>;

  expireEmptySessions(openedBefore: Date, closedAt: Date): Promise<number>;

  setCustomerNameFromQr(
    sessionId: string,
    tableQrToken: string,
    customerName: string,
  ): Promise<TableSession | null>;

  findOpenSessions(): Promise<OpenTableSessionSummary[]>;

  findOrdersForQrSession(
    sessionId: string,
    tableQrToken: string,
  ): Promise<QrTableSessionOrders | null>;

  closeWithCash(
    sessionId: string,
    closedByProfileId: string,
  ): Promise<ClosedTableSessionSummary>;
}
