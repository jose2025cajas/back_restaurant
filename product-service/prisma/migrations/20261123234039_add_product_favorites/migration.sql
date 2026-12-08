-- CreateTable
CREATE TABLE "favorites" (
    "id" UUID NOT NULL,
    "profile_id" UUID NOT NULL,
    "product_id" UUID NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "favorites_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "favorites_profile_id_created_at_idx" ON "favorites"("profile_id", "created_at");

-- CreateIndex
CREATE UNIQUE INDEX "favorites_profile_id_product_id_key" ON "favorites"("profile_id", "product_id");

-- AddForeignKey
ALTER TABLE "favorites" ADD CONSTRAINT "favorites_product_id_fkey" FOREIGN KEY ("product_id") REFERENCES "products"("id") ON DELETE CASCADE ON UPDATE CASCADE;
