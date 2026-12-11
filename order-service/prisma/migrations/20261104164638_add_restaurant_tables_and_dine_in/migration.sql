-- AlterEnum
ALTER TYPE "order_sensei"."OrderType" ADD VALUE 'DINE_IN';

-- AlterTable
ALTER TABLE "order_sensei"."orders" ADD COLUMN     "table_id" UUID;

-- CreateTable
CREATE TABLE "order_sensei"."restaurant_tables" (
    "id" UUID NOT NULL,
    "number" INTEGER NOT NULL,
    "capacity" INTEGER NOT NULL,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "qr_token" UUID NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "restaurant_tables_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "restaurant_tables_number_key" ON "order_sensei"."restaurant_tables"("number");

-- CreateIndex
CREATE UNIQUE INDEX "restaurant_tables_qr_token_key" ON "order_sensei"."restaurant_tables"("qr_token");

-- CreateIndex
CREATE INDEX "orders_table_id_created_at_idx" ON "order_sensei"."orders"("table_id", "created_at");

-- AddForeignKey
ALTER TABLE "order_sensei"."orders" ADD CONSTRAINT "orders_table_id_fkey" FOREIGN KEY ("table_id") REFERENCES "order_sensei"."restaurant_tables"("id") ON DELETE RESTRICT ON UPDATE CASCADE;