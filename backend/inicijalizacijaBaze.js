
import prisma from "./baza.js";
import bcrypt from "bcryptjs";

async function inicijalizujBazu() {
    try {
        // KREIRANJE ADMINISTRATORSKOG NALOGA
        const postojeciAdmin = await prisma.korisnik.findUnique({
            where: {
                email: "admin@skolskikutak.rs"
            }
        });

        if (!postojeciAdmin) {
            const lozinka = await bcrypt.hash("Admin123!", 10);

            await prisma.korisnik.create({
                data: {
                    ime: "Administrator",
                    prezime: "Sistema",
                    email: "admin@skolskikutak.rs",
                    lozinka,
                    uloga: "ADMIN"
                }
            });

            console.log("Administratorski nalog je kreiran.");
        }

        // POČETNI PROIZVODI
        const proizvodi = [
            {
                naziv: "Sveska A4 na linije",
                cena: 250,
                slika: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=400"
            },
            {
                naziv: "Beležnica A5",
                cena: 300,
                slika: "https://images.unsplash.com/photo-1531058020387-3be344556be6?w=400"
            },
            {
                naziv: "Grafitna olovka HB",
                cena: 50,
                slika: "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=400"
            },
            {
                naziv: "Hemijska olovka plava",
                cena: 80,
                slika: "https://images.unsplash.com/photo-1585336261022-680e295ce3fe?w=400"
            },
            {
                naziv: "Set markera u boji",
                cena: 420,
                slika: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400"
            },
            {
                naziv: "Plastični lenjir 30 cm",
                cena: 100,
                slika: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=400"
            },
            {
                naziv: "Drvene bojice 12/1",
                cena: 350,
                slika: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400"
            },
            {
                naziv: "Vodene boje 12/1",
                cena: 280,
                slika: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400"
            },
            {
                naziv: "Pernica sa rajsferšlusom",
                cena: 650,
                slika: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400"
            },
            {
                naziv: "Školski ranac",
                cena: 2500,
                slika: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=400"
            },
            {
                naziv: "Gumica za brisanje",
                cena: 60,
                slika: "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=400"
            },
            {
                naziv: "Flomasteri 12/1",
                cena: 320,
                slika: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400"
            },
            {
                naziv: "Blok za crtanje A4",
                cena: 180,
                slika: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400"
            },
            {
                naziv: "Plastična fascikla",
                cena: 120,
                slika: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=400"
            },
            {
                naziv: "Blok papira u boji",
                cena: 220,
                slika: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400"
            }
        ];

        // UNOS PROIZVODA U BAZU
        for (const proizvod of proizvodi) {
            const postojeciProizvod = await prisma.proizvod.findFirst({
                where: {
                    naziv: proizvod.naziv
                }
            });

            if (!postojeciProizvod) {
                await prisma.proizvod.create({
                    data: {
                        ...proizvod,
                        stanje: 100
                    }
                });

                console.log("Dodat proizvod:", proizvod.naziv);
            }
        }

        console.log("Inicijalizacija baze je uspešno završena!");

    } catch (error) {
        console.error("Greška prilikom inicijalizacije baze:", error);
    } finally {
        await prisma.$disconnect();
    }
}

inicijalizujBazu();
