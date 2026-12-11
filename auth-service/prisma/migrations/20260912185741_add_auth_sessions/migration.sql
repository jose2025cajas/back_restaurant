/*
  Warnings:

  - Added the required column `session_id` to the `refresh_tokens` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "auth_sensei"."refresh_tokens" ADD COLUMN     "session_id" UUID NOT NULL;

-- CreateTable
CREATE TABLE "auth_sensei"."sessions" (
    "id" UUID NOT NULL,
    "account_id" UUID NOT NULL,
    "expires_at" TIMESTAMP(3) NOT NULL,
    "revoked_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "sessions_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "sessions_account_id_idx" ON "auth_sensei"."sessions"("account_id");

-- CreateIndex
CREATE INDEX "refresh_tokens_account_id_idx" ON "auth_sensei"."refresh_tokens"("account_id");

-- CreateIndex
CREATE INDEX "refresh_tokens_session_id_idx" ON "auth_sensei"."refresh_tokens"("session_id");

-- AddForeignKey
ALTER TABLE "auth_sensei"."refresh_tokens" ADD CONSTRAINT "refresh_tokens_session_id_fkey" FOREIGN KEY ("session_id") REFERENCES "auth_sensei"."sessions"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "auth_sensei"."sessions" ADD CONSTRAINT "sessions_account_id_fkey" FOREIGN KEY ("account_id") REFERENCES "auth_sensei"."accounts"("id") ON DELETE CASCADE ON UPDATE CASCADE;