-- CreateTable
CREATE TABLE "public"."usuario" (
    "cpf" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "senha" TEXT NOT NULL,
    "endereco" TEXT NOT NULL,
    "data_nasci" TEXT NOT NULL,
    "telefone" TEXT NOT NULL,
    "data_cad" TEXT NOT NULL,

    CONSTRAINT "usuario_pkey" PRIMARY KEY ("cpf")
);

-- CreateTable
CREATE TABLE "public"."compra" (
    "id_compra" SERIAL NOT NULL,
    "id_usuario" TEXT NOT NULL,
    "id_prod" INTEGER NOT NULL,

    CONSTRAINT "compra_pkey" PRIMARY KEY ("id_compra")
);

-- CreateTable
CREATE TABLE "public"."produto" (
    "id_prod" SERIAL NOT NULL,
    "nome" TEXT NOT NULL,
    "descricao" TEXT,
    "foto" BYTEA NOT NULL,
    "preco" DECIMAL(65,30) NOT NULL,
    "id_cat" INTEGER NOT NULL,

    CONSTRAINT "produto_pkey" PRIMARY KEY ("id_prod")
);

-- CreateTable
CREATE TABLE "public"."anuncia" (
    "id_anuncio" SERIAL NOT NULL,
    "id_vendedor" TEXT NOT NULL,
    "id_produto" INTEGER NOT NULL,

    CONSTRAINT "anuncia_pkey" PRIMARY KEY ("id_anuncio")
);

-- CreateTable
CREATE TABLE "public"."vendedor" (
    "cpf" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "senha" TEXT NOT NULL,
    "endereco" TEXT NOT NULL,
    "data_nasci" TEXT NOT NULL,
    "telefone" TEXT NOT NULL,
    "data_cad" TEXT NOT NULL,

    CONSTRAINT "vendedor_pkey" PRIMARY KEY ("cpf")
);

-- CreateTable
CREATE TABLE "public"."categoria" (
    "id_cat" SERIAL NOT NULL,
    "nome_cat" TEXT NOT NULL,

    CONSTRAINT "categoria_pkey" PRIMARY KEY ("id_cat")
);

-- CreateIndex
CREATE UNIQUE INDEX "usuario_cpf_key" ON "public"."usuario"("cpf");

-- CreateIndex
CREATE UNIQUE INDEX "usuario_email_key" ON "public"."usuario"("email");

-- CreateIndex
CREATE UNIQUE INDEX "compra_id_compra_key" ON "public"."compra"("id_compra");

-- CreateIndex
CREATE UNIQUE INDEX "produto_id_prod_key" ON "public"."produto"("id_prod");

-- CreateIndex
CREATE UNIQUE INDEX "anuncia_id_anuncio_key" ON "public"."anuncia"("id_anuncio");

-- CreateIndex
CREATE UNIQUE INDEX "vendedor_cpf_key" ON "public"."vendedor"("cpf");

-- CreateIndex
CREATE UNIQUE INDEX "vendedor_email_key" ON "public"."vendedor"("email");

-- CreateIndex
CREATE UNIQUE INDEX "categoria_id_cat_key" ON "public"."categoria"("id_cat");

-- AddForeignKey
ALTER TABLE "public"."compra" ADD CONSTRAINT "compra_id_prod_fkey" FOREIGN KEY ("id_prod") REFERENCES "public"."produto"("id_prod") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."compra" ADD CONSTRAINT "compra_id_usuario_fkey" FOREIGN KEY ("id_usuario") REFERENCES "public"."usuario"("cpf") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."produto" ADD CONSTRAINT "produto_id_cat_fkey" FOREIGN KEY ("id_cat") REFERENCES "public"."categoria"("id_cat") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."anuncia" ADD CONSTRAINT "anuncia_id_vendedor_fkey" FOREIGN KEY ("id_vendedor") REFERENCES "public"."vendedor"("cpf") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."anuncia" ADD CONSTRAINT "anuncia_id_produto_fkey" FOREIGN KEY ("id_produto") REFERENCES "public"."produto"("id_prod") ON DELETE CASCADE ON UPDATE CASCADE;
