-- CreateTable
CREATE TABLE "product_sensei"."favorites" (
    "id" UUID NOT NULL,
    "profile_id" UUID NOT NULL,
    "product_id" UUID NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "favorites_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "favorites_profile_id_created_at_idx" ON "product_sensei"."favorites"("profile_id", "created_at");

-- CreateIndex
CREATE UNIQUE INDEX "favorites_profile_id_product_id_key" ON "product_sensei"."favorites"("profile_id", "product_id");

-- AddForeignKey
ALTER TABLE "product_sensei"."favorites" ADD CONSTRAINT "favorites_product_id_fkey" FOREIGN KEY ("product_id") REFERENCES "product_sensei"."products"("id") ON DELETE CASCADE ON UPDATE CASCADE;