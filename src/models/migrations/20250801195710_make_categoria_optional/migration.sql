/*
  Warnings:

  - You are about to alter the column `preco` on the `produto` table. The data in that column could be lost. The data in that column will be cast from `Decimal(65,30)` to `DoublePrecision`.

*/
-- DropForeignKey
ALTER TABLE "public"."produto" DROP CONSTRAINT "produto_id_cat_fkey";

-- AlterTable
ALTER TABLE "public"."produto" ALTER COLUMN "preco" SET DATA TYPE DOUBLE PRECISION,
ALTER COLUMN "id_cat" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "public"."produto" ADD CONSTRAINT "produto_id_cat_fkey" FOREIGN KEY ("id_cat") REFERENCES "public"."categoria"("id_cat") ON DELETE SET NULL ON UPDATE CASCADE;
