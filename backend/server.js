
import express from "express";
import cors from "cors";
import "dotenv/config";
import prisma from "./baza.js";

const app = express();

app.use(cors());
app.use(express.json());

// Provera rada servera i konekcije sa bazom
app.get("/api/status", async (req, res) => {
    try {
        await prisma.$queryRaw`SELECT 1`;

        res.json({
            poruka: "Backend i baza podataka su povezani!"
        });
    } catch (error) {
        console.error(error);

        res.status(500).json({
            poruka: "Greška pri povezivanju sa bazom."
        });
    }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server je pokrenut na portu ${PORT}`);
});
