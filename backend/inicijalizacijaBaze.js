
import prisma from "./baza.js";
import bcrypt from "bcryptjs";

export async function inicijalizujBazu() {
    try {

        // Provera administratorskog naloga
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

        // Promena starih naziva proizvoda
        await prisma.proizvod.updateMany({
            where: {
                naziv: "Beležnica A5"
            },
            data: {
                naziv: "Sveska A5"
            }
        });

        await prisma.proizvod.updateMany({
            where: {
                naziv: "Plastični lenjir 30 cm"
            },
            data: {
                naziv: "Plastični lenjir"
            }
        });

        // Spisak proizvoda
        const proizvodi = [
            {
                naziv: "Sveska A4 na linije",
                cena: 250,
                slika: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=400"
            },
            {
                naziv: "Sveska A5",
                cena: 300,
                slika: "https://www.schoolmaterialen.nl/public/data/image/article/15753/55725/large/schrift-a5-lijnen.jpg"
            },
            {
                naziv: "Grafitna olovka HB",
                cena: 50,
                slika: "https://www.mundodoartista.com.br/cdn/shop/files/210131-lapis-grafite-staedtler-hexagonal-hb-499028.jpg?v=1764362377"
            },
            {
                naziv: "Hemijska olovka plava",
                cena: 80,
                slika: "https://images.unsplash.com/photo-1585336261022-680e295ce3fe?w=400"
            },
            {
                naziv: "Set markera u boji",
                cena: 420,
                slika: "https://leonora.vteximg.com.br/arquivos/ids/157254-1000-1000/caneta_hidrocor_big_6_cores-1.jpg?v=637365498397730000"
            },
            {
                naziv: "Plastični lenjir",
                cena: 100,
                slika: "https://storage.googleapis.com/catalog-pictures-carrefour-es/catalog/pictures/hd_510x_/8425901211300_1.jpg"
            },
            {
                naziv: "Drvene bojice 12/1",
                cena: 350,
                slika: "https://watts-online.jp/cdn/shop/files/021209_1_e8f5a9bf-e67d-4a81-a894-164813ea8c6c.jpg?v=1704868805&width=1200"
            },
            {
                naziv: "Vodene boje 12/1",
                cena: 280,
                slika: "https://static.ananas.rs/assets/Product_Images/Media_planet/8715427065205.jpg"
            },
            {
                naziv: "Pernica sa rajsferšlusom",
                cena: 650,
                slika: "https://i5.walmartimages.com/seo/Bwomeauty-College-Supplies-Cute-Portable-Pencil-Case-Large-Pen-Case-Stationery-Organizer-For-College-Teenagers-Thildren-Student-Gifts_5c6b0c66-1617-4693-a932-183f9b49a9a3.3436fbae584ef241c4165f5c562768c0.jpeg"
            },
            {
                naziv: "Školski ranac",
                cena: 2500,
                slika: "https://image.made-in-china.com/318f0j00uamRdJNnwPck/20221027-728da7613b4de910-383682002191-mp4-264-hd-taobao-mp4.webp"
            },
            {
                naziv: "Gumica za brisanje",
                cena: 60,
                slika: "https://www.paperstone.co.uk/images/425/FS938164.jpg"
            },
            {
                naziv: "Flomasteri 12/1",
                cena: 320,
                slika: "https://cc.vivat.in.ua/images/800x800/image/LKImages/Centropen/01459_7790-12-TP_01.jpg"
            },
            {
                naziv: "Blok za crtanje A4",
                cena: 180,
                slika: "https://www.cdiscount.com/pdt2/4/3/6/1/550x550/aabmj76436/rw/carnet-de-croquis-a4-carnet.jpg"
            },
            {
                naziv: "Plastična fascikla",
                cena: 120,
                slika: "https://www.cdiscount.com/pdt2/0/9/0/2/700x700/auc2008944864090/rw/transparent-a4-document-document-sac-enveloppe-tit.jpg"
            },
            {
                naziv: "Blok papira u boji",
                cena: 220,
                slika: "https://www.artshedbrisbane.com.au/cdn/shop/files/MontMarteColouredPaperPadA4120sheets70gsm-ArtShedBrisbane3.webp?v=1729854792&width=1445"
            }
        ];

        // Dodavanje novih i ažuriranje postojećih proizvoda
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

            } else {
                await prisma.proizvod.update({
                    where: {
                        id: postojeciProizvod.id
                    },
                    data: {
                        cena: proizvod.cena,
                        slika: proizvod.slika
                    }
                });

                console.log("Ažuriran proizvod:", proizvod.naziv);
            }
        }

        console.log("Inicijalizacija baze je uspešno završena!");

    } catch (error) {
        console.error("Greška prilikom inicijalizacije baze:", error);
        throw error;
    }
}