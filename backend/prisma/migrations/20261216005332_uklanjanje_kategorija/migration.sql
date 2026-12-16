/*
  Warnings:

  - You are about to drop the `Kategorija` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the column `kategorijaId` on the `Proizvod` table. All the data in the column will be lost.

*/
-- DropIndex
DROP INDEX "Kategorija_naziv_key";

-- DropTable
PRAGMA foreign_keys=off;
DROP TABLE "Kategorija";
PRAGMA foreign_keys=on;

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Proizvod" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "naziv" TEXT NOT NULL,
    "opis" TEXT,
    "cena" REAL NOT NULL,
    "slika" TEXT NOT NULL,
    "stanje" INTEGER NOT NULL DEFAULT 100
);
INSERT INTO "new_Proizvod" ("cena", "id", "naziv", "opis", "slika", "stanje") SELECT "cena", "id", "naziv", "opis", "slika", "stanje" FROM "Proizvod";
DROP TABLE "Proizvod";
ALTER TABLE "new_Proizvod" RENAME TO "Proizvod";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
