
import jwt from "jsonwebtoken";
import { JWT_SECRET } from "./autentifikacija.js";

export function proveriPrijavu(req, res, next) {
    const zaglavlje = req.headers.authorization;

    if (!zaglavlje || !zaglavlje.startsWith("Bearer ")) {
        return res.status(401).json({
            poruka: "Morate se prijaviti."
        });
    }

    const token = zaglavlje.split(" ")[1];

    try {
        const podaci = jwt.verify(token, JWT_SECRET);

        req.korisnik = podaci;

        next();

    } catch (error) {
        return res.status(401).json({
            poruka: "Nevažeći ili istekao token."
        });
    }
}


export function samoAdministrator(req, res, next) {
    if (req.korisnik.uloga !== "ADMIN") {
        return res.status(403).json({
            poruka: "Nemate dozvolu za ovu funkcionalnost."
        });
    }

    next();
}
