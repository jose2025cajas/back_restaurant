-- CreateTable
CREATE TABLE "product_sensei"."combo_favorites" (
    "id" UUID NOT NULL,
    "profile_id" UUID NOT NULL,
    "combo_id" UUID NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "combo_favorites_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "combo_favorites_profile_id_created_at_idx" ON "product_sensei"."combo_favorites"("profile_id", "created_at");

-- CreateIndex
CREATE UNIQUE INDEX "combo_favorites_profile_id_combo_id_key" ON "product_sensei"."combo_favorites"("profile_id", "combo_id");

-- AddForeignKey
ALTER TABLE "product_sensei"."combo_favorites" ADD CONSTRAINT "combo_favorites_combo_id_fkey" FOREIGN KEY ("combo_id") REFERENCES "product_sensei"."combos"("id") ON DELETE CASCADE ON UPDATE CASCADE;