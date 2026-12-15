
let administrator = false;

let adminPanel = document.getElementById("adminPanel");
let proizvodi = document.querySelectorAll(".proizvod");

if (administrator) {
    adminPanel.style.display = "block";

    proizvodi.forEach(proizvod => {
        let dugme = document.createElement("button");

        dugme.textContent = "Ukloni proizvod";
        dugme.className = "ukloni-proizvod";

        dugme.onclick = function () {
            proizvod.remove();
        };

        proizvod.appendChild(dugme);
    });
} else {
    adminPanel.style.display = "none";
}

document.getElementById("formaNovogProizvoda").addEventListener("submit", function(event) {
    event.preventDefault();

    if (!administrator) {
        return;
    }

    let naziv = document.getElementById("nazivNovog").value;
    let cena = Number(document.getElementById("cenaNovog").value);
    let slika = document.getElementById("slikaNovog").value;

    let proizvod = document.createElement("div");
    proizvod.className = "proizvod";

    let slikaProizvoda = document.createElement("img");
    slikaProizvoda.src = slika;
    slikaProizvoda.alt = naziv;

    let naslov = document.createElement("h3");
    naslov.textContent = naziv;

    let cenaProizvoda = document.createElement("p");
    cenaProizvoda.textContent = cena + " RSD";

    let labela = document.createElement("label");
    labela.textContent = "Količina:";

    let kolicina = document.createElement("input");
    kolicina.type = "number";
    kolicina.min = "1";
    kolicina.value = "1";

    let dugmeKorpa = document.createElement("button");
    dugmeKorpa.textContent = "Dodaj u korpu";

    dugmeKorpa.onclick = function () {
        dodajUKorpu(naziv, cena, slika, kolicina.value);
    };

    let dugmeUkloni = document.createElement("button");
    dugmeUkloni.textContent = "Ukloni proizvod";
    dugmeUkloni.className = "ukloni-proizvod";

    dugmeUkloni.onclick = function () {
        proizvod.remove();
    };

    proizvod.appendChild(slikaProizvoda);
    proizvod.appendChild(naslov);
    proizvod.appendChild(cenaProizvoda);
    proizvod.appendChild(labela);
    proizvod.appendChild(kolicina);
    proizvod.appendChild(dugmeKorpa);
    proizvod.appendChild(dugmeUkloni);

    document.querySelector(".proizvodi").appendChild(proizvod);

    document.getElementById("formaNovogProizvoda").reset();

    alert("Proizvod je dodat!");
});
