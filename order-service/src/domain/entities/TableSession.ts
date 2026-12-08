export type TableSessionStatus = "OPEN" | "CLOSED";
export type TableSessionPaymentMethod = "ONLINE" | "CASH";

export interface TableSession {
  id: string;
  tableId: string;
  customerName: string | null;
  status: TableSessionStatus;
  openedAt: Date;
  closedAt: Date | null;
  closedByProfileId: string | null;
  paymentMethod: TableSessionPaymentMethod | null;
  paidTotal: number | null;
}
