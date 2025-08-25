-- CreateTable
CREATE TABLE "public"."Anuncio" (
    "id" SERIAL NOT NULL,
    "titulo" TEXT NOT NULL,
    "descricao" TEXT,

    CONSTRAINT "Anuncio_pkey" PRIMARY KEY ("id")
);
