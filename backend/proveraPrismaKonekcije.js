
import prisma from "./baza.js";

async function testPrisma() {
    try {
        // Dodavanje testnog korisnika
        const korisnik = await prisma.korisnik.create({
            data: {
                ime: "Test",
                prezime: "Korisnik",
                email: "test" + Date.now() + "@gmail.com",
                lozinka: "test123"
            }
        });

        console.log("Korisnik je uspešno dodat:");
        console.log(korisnik);

        // Čitanje korisnika iz baze
        const pronadjenKorisnik = await prisma.korisnik.findUnique({
            where: {
                id: korisnik.id
            }
        });

        console.log("Korisnik je uspešno pronađen:");
        console.log(pronadjenKorisnik);

        // Brisanje testnog korisnika
        await prisma.korisnik.delete({
            where: {
                id: korisnik.id
            }
        });

        console.log("Testni korisnik je uspešno obrisan!");

    } catch (error) {
        console.log("Došlo je do greške:", error);
    } finally {
        await prisma.$disconnect();
    }
}

testPrisma();
