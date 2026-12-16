
let proizvodiIzBaze = null;

async function dohvatiProizvodeIzBaze() {
    if (!proizvodiIzBaze) {
        proizvodiIzBaze = await apiFetch("/proizvodi");
    }

    return proizvodiIzBaze;
}

async function dodajUKorpu(naziv, cena, slika, kolicina) {
    kolicina = Number(kolicina);

    if (!Number.isInteger(kolicina) || kolicina < 1) {
        alert("Unesite ispravnu količinu!");
        return;
    }

    try {
        const proizvodi = await dohvatiProizvodeIzBaze();

        const proizvodIzBaze = proizvodi.find(
            p => p.naziv === naziv
        );

        if (!proizvodIzBaze) {
            alert("Proizvod nije pronađen u bazi podataka.");
            return;
        }

        let korpa = JSON.parse(localStorage.getItem("korpa")) || [];

        let proizvod = korpa.find(
            p => p.proizvodId === proizvodIzBaze.id
        );

        if (proizvod) {
            proizvod.kolicina += kolicina;
        } else {
            korpa.push({
                proizvodId: proizvodIzBaze.id,
                naziv: proizvodIzBaze.naziv,
                cena: proizvodIzBaze.cena,
                slika: proizvodIzBaze.slika,
                kolicina: kolicina
            });
        }

        localStorage.setItem("korpa", JSON.stringify(korpa));

        alert("Proizvod je dodat u korpu!");

    } catch (error) {
        alert(error.message || "Greška prilikom dodavanja proizvoda.");
    }
}
