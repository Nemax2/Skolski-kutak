-- CreateTable
CREATE TABLE "Korisnik" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "ime" TEXT NOT NULL,
    "prezime" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "lozinka" TEXT NOT NULL,
    "uloga" TEXT NOT NULL DEFAULT 'KORISNIK',
    "datumKreiranja" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "Kategorija" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "naziv" TEXT NOT NULL,
    "opis" TEXT
);

-- CreateTable
CREATE TABLE "Proizvod" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "naziv" TEXT NOT NULL,
    "opis" TEXT,
    "cena" REAL NOT NULL,
    "slika" TEXT NOT NULL,
    "stanje" INTEGER NOT NULL DEFAULT 0,
    "kategorijaId" INTEGER NOT NULL,
    CONSTRAINT "Proizvod_kategorijaId_fkey" FOREIGN KEY ("kategorijaId") REFERENCES "Kategorija" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Porudzbina" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "datum" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "ukupnaCena" REAL NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'NA_CEKANJU',
    "korisnikId" INTEGER NOT NULL,
    CONSTRAINT "Porudzbina_korisnikId_fkey" FOREIGN KEY ("korisnikId") REFERENCES "Korisnik" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "StavkaPorudzbine" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "kolicina" INTEGER NOT NULL,
    "cena" REAL NOT NULL,
    "porudzbinaId" INTEGER NOT NULL,
    "proizvodId" INTEGER NOT NULL,
    CONSTRAINT "StavkaPorudzbine_porudzbinaId_fkey" FOREIGN KEY ("porudzbinaId") REFERENCES "Porudzbina" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "StavkaPorudzbine_proizvodId_fkey" FOREIGN KEY ("proizvodId") REFERENCES "Proizvod" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "Korisnik_email_key" ON "Korisnik"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Kategorija_naziv_key" ON "Kategorija"("naziv");
