
import express from "express";
import prisma from "../baza.js";
import { proveriPrijavu, samoAdministrator } from "./proveraPrijave.js";

const router = express.Router();

router.get("/", async (req, res) => {
    try {
        const proizvodi = await prisma.proizvod.findMany();

        res.json(proizvodi);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            poruka: "Greška prilikom učitavanja proizvoda."
        });
    }
});

router.get("/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                poruka: "Neispravan ID proizvoda."
            });
        }

        const proizvod = await prisma.proizvod.findUnique({
            where: { id }
        });

        if (!proizvod) {
            return res.status(404).json({
                poruka: "Proizvod nije pronađen."
            });
        }

        res.json(proizvod);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            poruka: "Greška prilikom učitavanja proizvoda."
        });
    }
});

router.post("/", proveriPrijavu, samoAdministrator, async (req, res) => {
    try {
        const { naziv, cena, slika } = req.body;

        const cenaBroj = Number(cena);

        if (
            typeof naziv !== "string" || !naziv.trim() ||
            typeof slika !== "string" || !slika.trim() ||
            !Number.isFinite(cenaBroj) || cenaBroj <= 0
        ) {
            return res.status(400).json({
                poruka: "Proverite podatke o proizvodu."
            });
        }

        const proizvod = await prisma.proizvod.create({
            data: {
                naziv: naziv.trim(),
                cena: cenaBroj,
                slika: slika.trim(),
                stanje: 100
            }
        });

        res.status(201).json({
            poruka: "Proizvod je uspešno dodat!",
            proizvod
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            poruka: "Greška prilikom dodavanja proizvoda."
        });
    }
});

router.put("/:id", proveriPrijavu, samoAdministrator, async (req, res) => {
    try {
        const id = Number(req.params.id);
        const { naziv, cena, slika, stanje } = req.body;

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                poruka: "Neispravan ID proizvoda."
            });
        }

        const podaci = {};

        if (naziv !== undefined) {
            if (typeof naziv !== "string" || !naziv.trim()) {
                return res.status(400).json({
                    poruka: "Naziv proizvoda nije ispravan."
                });
            }

            podaci.naziv = naziv.trim();
        }

        if (cena !== undefined) {
            const cenaBroj = Number(cena);

            if (!Number.isFinite(cenaBroj) || cenaBroj <= 0) {
                return res.status(400).json({
                    poruka: "Cena proizvoda nije ispravna."
                });
            }

            podaci.cena = cenaBroj;
        }

        if (slika !== undefined) {
            if (typeof slika !== "string" || !slika.trim()) {
                return res.status(400).json({
                    poruka: "Slika proizvoda nije ispravna."
                });
            }

            podaci.slika = slika.trim();
        }

        if (stanje !== undefined) {
            const stanjeBroj = Number(stanje);

            if (!Number.isInteger(stanjeBroj) || stanjeBroj < 0) {
                return res.status(400).json({
                    poruka: "Stanje proizvoda nije ispravno."
                });
            }

            podaci.stanje = stanjeBroj;
        }

        if (Object.keys(podaci).length === 0) {
            return res.status(400).json({
                poruka: "Niste uneli podatke za izmenu."
            });
        }

        const proizvod = await prisma.proizvod.update({
            where: { id },
            data: podaci
        });

        res.json({
            poruka: "Proizvod je uspešno izmenjen!",
            proizvod
        });

    } catch (error) {
        console.error(error);

        if (error.code === "P2025") {
            return res.status(404).json({
                poruka: "Proizvod nije pronađen."
            });
        }

        res.status(500).json({
            poruka: "Greška prilikom izmene proizvoda."
        });
    }
});

router.delete("/:id", proveriPrijavu, samoAdministrator, async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                poruka: "Neispravan ID proizvoda."
            });
        }

        await prisma.proizvod.delete({
            where: { id }
        });

        res.json({
            poruka: "Proizvod je uspešno obrisan!"
        });

    } catch (error) {
        console.error(error);

        if (error.code === "P2025") {
            return res.status(404).json({
                poruka: "Proizvod nije pronađen."
            });
        }

        if (error.code === "P2003") {
            return res.status(400).json({
                poruka: "Proizvod se nalazi u postojećoj porudžbini i ne može se obrisati."
            });
        }

        res.status(500).json({
            poruka: "Greška prilikom brisanja proizvoda."
        });
    }
});

export default router;
