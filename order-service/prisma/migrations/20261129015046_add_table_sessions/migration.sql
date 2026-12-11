-- CreateEnum
CREATE TYPE "order_sensei"."TableSessionStatus" AS ENUM ('OPEN', 'CLOSED');

-- AlterEnum
ALTER TYPE "order_sensei"."PaymentMethod" ADD VALUE 'CASH';

-- AlterTable
ALTER TABLE "order_sensei"."orders" ADD COLUMN     "table_session_id" UUID;

-- CreateTable
CREATE TABLE "order_sensei"."table_sessions" (
    "id" UUID NOT NULL,
    "table_id" UUID NOT NULL,
    "status" "order_sensei"."TableSessionStatus" NOT NULL DEFAULT 'OPEN',
    "opened_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "closed_at" TIMESTAMP(3),
    "closed_by_profile_id" UUID,
    "payment_method" "order_sensei"."PaymentMethod",
    "paid_total" DECIMAL(10,2),

    CONSTRAINT "table_sessions_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "table_sessions_table_id_status_opened_at_idx" ON "order_sensei"."table_sessions"("table_id", "status", "opened_at");

-- CreateIndex
CREATE INDEX "orders_table_session_id_idx" ON "order_sensei"."orders"("table_session_id");

-- AddForeignKey
ALTER TABLE "order_sensei"."orders" ADD CONSTRAINT "orders_table_session_id_fkey" FOREIGN KEY ("table_session_id") REFERENCES "order_sensei"."table_sessions"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "order_sensei"."table_sessions" ADD CONSTRAINT "table_sessions_table_id_fkey" FOREIGN KEY ("table_id") REFERENCES "order_sensei"."restaurant_tables"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

CREATE UNIQUE INDEX "table_sessions_one_open_per_table"
ON "order_sensei"."table_sessions" ("table_id")
WHERE "status" = 'OPEN';