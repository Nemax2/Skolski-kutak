
import express from "express";
import prisma from "../baza.js";
import { proveriPrijavu, samoAdministrator } from "./proveraPrijave.js";

const router = express.Router();


router.post("/", proveriPrijavu, async (req, res) => {
    try {
        const { proizvodi } = req.body;

        if (!Array.isArray(proizvodi) || proizvodi.length === 0) {
            return res.status(400).json({
                poruka: "Korpa je prazna."
            });
        }

        const rezultat = await prisma.$transaction(async (tx) => {
            let ukupnaCena = 0;
            const stavke = [];

            for (const stavka of proizvodi) {
                const proizvodId = Number(stavka.proizvodId);
                const kolicina = Number(stavka.kolicina);

                if (!Number.isInteger(proizvodId) || proizvodId <= 0 ||
                    !Number.isInteger(kolicina) || kolicina <= 0) {
                    throw new Error("NEISPRAVNI_PODACI");
                }

                const proizvod = await tx.proizvod.findUnique({
                    where: { id: proizvodId }
                });

                if (!proizvod) {
                    throw new Error("PROIZVOD_NE_POSTOJI");
                }

                if (proizvod.stanje < kolicina) {
                    throw new Error("NEMA_DOVOLJNO_PROIZVODA");
                }

                ukupnaCena += proizvod.cena * kolicina;

                stavke.push({
                    proizvodId: proizvod.id,
                    kolicina,
                    cena: proizvod.cena
                });

                await tx.proizvod.update({
                    where: { id: proizvod.id },
                    data: {
                        stanje: {
                            decrement: kolicina
                        }
                    }
                });
            }

            const porudzbina = await tx.porudzbina.create({
                data: {
                    korisnikId: req.korisnik.id,
                    ukupnaCena,
                    stavke: {
                        create: stavke
                    }
                },
                include: {
                    stavke: {
                        include: {
                            proizvod: true
                        }
                    }
                }
            });

            return porudzbina;
        });

        res.status(201).json({
            poruka: "Porudžbina je uspešno kreirana!",
            porudzbina: rezultat
        });

    } catch (error) {
        console.error(error);

        if (error.message === "NEISPRAVNI_PODACI") {
            return res.status(400).json({
                poruka: "Podaci o proizvodima nisu ispravni."
            });
        }

        if (error.message === "PROIZVOD_NE_POSTOJI") {
            return res.status(404).json({
                poruka: "Jedan od proizvoda ne postoji."
            });
        }

        if (error.message === "NEMA_DOVOLJNO_PROIZVODA") {
            return res.status(400).json({
                poruka: "Nema dovoljno proizvoda na stanju."
            });
        }

        res.status(500).json({
            poruka: "Greška prilikom kreiranja porudžbine."
        });
    }
});


router.get("/moje", proveriPrijavu, async (req, res) => {
    try {
        const porudzbine = await prisma.porudzbina.findMany({
            where: {
                korisnikId: req.korisnik.id
            },
            include: {
                stavke: {
                    include: {
                        proizvod: true
                    }
                }
            },
            orderBy: {
                datum: "desc"
            }
        });

        res.json(porudzbine);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            poruka: "Greška prilikom učitavanja porudžbina."
        });
    }
});


router.get("/", proveriPrijavu, samoAdministrator, async (req, res) => {
    try {
        const porudzbine = await prisma.porudzbina.findMany({
            include: {
                korisnik: {
                    select: {
                        id: true,
                        ime: true,
                        prezime: true,
                        email: true
                    }
                },
                stavke: {
                    include: {
                        proizvod: true
                    }
                }
            },
            orderBy: {
                datum: "desc"
            }
        });

        res.json(porudzbine);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            poruka: "Greška prilikom učitavanja porudžbina."
        });
    }
});

export default router;
