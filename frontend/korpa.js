function dodajUKorpu(naziv, cena, slika, kolicina) {
    let korpa = JSON.parse(localStorage.getItem("korpa")) || [];

    kolicina = parseInt(kolicina);

    if (kolicina < 1 || isNaN(kolicina)) {
        alert("Unesite ispravnu količinu!");
        return;
    }

    let proizvod = korpa.find(p => p.naziv === naziv);

    if (proizvod) {
        proizvod.kolicina += kolicina;
    } else {
        korpa.push({
            naziv: naziv,
            cena: cena,
            slika: slika,
            kolicina: kolicina
        });
    }

    localStorage.setItem("korpa", JSON.stringify(korpa));

    alert("Proizvod je dodat u korpu!");
}