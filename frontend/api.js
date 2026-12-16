
const API_URL = "/api";

const KLJUCEVI = {
    token: "skolskiKutakToken",
    korisnik: "skolskiKutakKorisnik"
};

function sacuvajSesiju(token, korisnik) {
    localStorage.setItem(KLJUCEVI.token, token);
    localStorage.setItem(
        KLJUCEVI.korisnik,
        JSON.stringify(korisnik)
    );
}

function obrisiSesiju() {
    localStorage.removeItem(KLJUCEVI.token);
    localStorage.removeItem(KLJUCEVI.korisnik);
}

function dohvatiToken() {
    return localStorage.getItem(KLJUCEVI.token);
}

function dohvatiKorisnika() {
    try {
        return JSON.parse(
            localStorage.getItem(KLJUCEVI.korisnik)
        ) || null;
    } catch {
        return null;
    }
}

function korisnikJeAdmin() {
    return dohvatiKorisnika()?.uloga === "ADMIN";
}

async function apiFetch(adresa, opcije = {}) {
    const zaglavlja = {
        ...(opcije.headers || {})
    };

    if (opcije.body && !zaglavlja["Content-Type"]) {
        zaglavlja["Content-Type"] = "application/json";
    }

    const token = dohvatiToken();

    if (token) {
        zaglavlja.Authorization = `Bearer ${token}`;
    }

    const odgovor = await fetch(`${API_URL}${adresa}`, {
        ...opcije,
        headers: zaglavlja
    });

    const tip = odgovor.headers.get("content-type") || "";

    const podaci = tip.includes("application/json")
        ? await odgovor.json()
        : await odgovor.text();

    if (!odgovor.ok) {
        const poruka =
            typeof podaci === "object" && podaci?.poruka
                ? podaci.poruka
                : "Došlo je do greške.";

        if (odgovor.status === 401) {
            obrisiSesiju();
        }

        throw new Error(poruka);
    }

    return podaci;
}
