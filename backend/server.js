import express from "express";
import cors from "cors";
import "dotenv/config";
import prisma from "./baza.js";
import path from "path";
import { fileURLToPath } from "url";

import autentifikacija from "./routes/autentifikacija.js";
import proizvodi from "./routes/proizvodi.js";
import porudzbine from "./routes/porudzbine.js";

import { inicijalizujBazu } from "./inicijalizacijaBaze.js";

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(cors());
app.use(express.json());

app.use("/api", autentifikacija);
app.use("/api/proizvodi", proizvodi);
app.use("/api/porudzbine", porudzbine);

app.use(express.static(path.join(__dirname, "../frontend")));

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

// Prvo inicijalizacija baze, zatim pokretanje servera
async function pokreniServer() {
    try {
        await inicijalizujBazu();

        app.listen(PORT, () => {
            console.log(`Server je pokrenut na portu ${PORT}`);
        });

    } catch (error) {
        console.error("Server nije pokrenut zbog greške u bazi.");
        await prisma.$disconnect();
        process.exit(1);
    }
}

pokreniServer();
