CREATE SCHEMA IF NOT EXISTS "order_sensei";

-- CreateEnum
CREATE TYPE "order_sensei"."OrderType" AS ENUM ('DELIVERY', 'PICKUP');

-- CreateEnum
CREATE TYPE "order_sensei"."OrderStatus" AS ENUM ('PENDING_PAYMENT', 'CONFIRMED', 'PREPARING', 'READY', 'COMPLETED', 'CANCELLED');

-- CreateEnum
CREATE TYPE "order_sensei"."PaymentMethod" AS ENUM ('ONLINE');

-- CreateEnum
CREATE TYPE "order_sensei"."PaymentStatus" AS ENUM ('PENDING', 'PAID', 'FAILED', 'REFUNDED');

-- CreateTable
CREATE TABLE "order_sensei"."orders" (
    "id" UUID NOT NULL,
    "order_number" VARCHAR(30) NOT NULL,
    "user_id" UUID,
    "type" "order_sensei"."OrderType" NOT NULL,
    "status" "order_sensei"."OrderStatus" NOT NULL DEFAULT 'PENDING_PAYMENT',
    "customer_name" VARCHAR(150) NOT NULL,
    "customer_phone" VARCHAR(20) NOT NULL,
    "delivery_address" VARCHAR(500),
    "payment_method" "order_sensei"."PaymentMethod" NOT NULL DEFAULT 'ONLINE',
    "payment_status" "order_sensei"."PaymentStatus" NOT NULL DEFAULT 'PENDING',
    "total" DECIMAL(10,2) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "orders_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "order_sensei"."order_items" (
    "id" UUID NOT NULL,
    "order_id" UUID NOT NULL,
    "product_id" UUID NOT NULL,
    "product_name" VARCHAR(150) NOT NULL,
    "quantity" INTEGER NOT NULL,
    "unit_price" DECIMAL(10,2) NOT NULL,
    "line_total" DECIMAL(10,2) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "order_items_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "orders_order_number_key" ON "order_sensei"."orders"("order_number");

-- CreateIndex
CREATE INDEX "orders_user_id_created_at_idx" ON "order_sensei"."orders"("user_id", "created_at");

-- CreateIndex
CREATE INDEX "orders_status_created_at_idx" ON "order_sensei"."orders"("status", "created_at");

-- CreateIndex
CREATE INDEX "order_items_order_id_idx" ON "order_sensei"."order_items"("order_id");

-- CreateIndex
CREATE INDEX "order_items_product_id_idx" ON "order_sensei"."order_items"("product_id");

-- AddForeignKey
ALTER TABLE "order_sensei"."order_items" ADD CONSTRAINT "order_items_order_id_fkey" FOREIGN KEY ("order_id") REFERENCES "order_sensei"."orders"("id") ON DELETE CASCADE ON UPDATE CASCADE;