
import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import prisma from "../baza.js";

const router = express.Router();

export const JWT_SECRET = "skolski_kutak_tajni_kljuc_2026";

router.post("/registracija", async (req, res) => {
    try {
        const { ime, prezime, email, lozinka } = req.body;

        if (!ime || !prezime || !email || !lozinka) {
            return res.status(400).json({
                poruka: "Popunite sva obavezna polja."
            });
        }

        if (lozinka.length < 6) {
            return res.status(400).json({
                poruka: "Lozinka mora imati najmanje 6 karaktera."
            });
        }

        const postojeciKorisnik = await prisma.korisnik.findUnique({
            where: {
                email: email.toLowerCase().trim()
            }
        });

        if (postojeciKorisnik) {
            return res.status(409).json({
                poruka: "Korisnik sa ovim email-om već postoji."
            });
        }

        const hesiranaLozinka = await bcrypt.hash(lozinka, 10);

        const korisnik = await prisma.korisnik.create({
            data: {
                ime,
                prezime,
                email: email.toLowerCase().trim(),
                lozinka: hesiranaLozinka,
                uloga: "KORISNIK"
            }
        });

        res.status(201).json({
            poruka: "Registracija je uspešna!",
            korisnik: {
                id: korisnik.id,
                ime: korisnik.ime,
                prezime: korisnik.prezime,
                email: korisnik.email,
                uloga: korisnik.uloga
            }
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            poruka: "Greška prilikom registracije."
        });
    }
});


router.post("/prijava", async (req, res) => {
    try {
        const { email, lozinka } = req.body;

        if (!email || !lozinka) {
            return res.status(400).json({
                poruka: "Unesite email i lozinku."
            });
        }

        const korisnik = await prisma.korisnik.findUnique({
            where: {
                email: email.toLowerCase().trim()
            }
        });

        if (!korisnik) {
            return res.status(401).json({
                poruka: "Pogrešan email ili lozinka."
            });
        }

        const ispravnaLozinka = await bcrypt.compare(
            lozinka,
            korisnik.lozinka
        );

        if (!ispravnaLozinka) {
            return res.status(401).json({
                poruka: "Pogrešan email ili lozinka."
            });
        }

        const token = jwt.sign(
            {
                id: korisnik.id,
                uloga: korisnik.uloga
            },
            JWT_SECRET,
            {
                expiresIn: "1d"
            }
        );

        res.json({
            poruka: "Uspešno ste se prijavili!",
            token,
            korisnik: {
                id: korisnik.id,
                ime: korisnik.ime,
                prezime: korisnik.prezime,
                email: korisnik.email,
                uloga: korisnik.uloga
            }
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            poruka: "Greška prilikom prijave."
        });
    }
});

export default router;