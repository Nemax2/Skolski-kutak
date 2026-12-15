
function prikaziKorpu() {
    let korpa = JSON.parse(localStorage.getItem("korpa")) || [];

    let prikaz = document.getElementById("proizvodiUKorpi");
    let ukupno = 0;

    prikaz.innerHTML = "";

    if (korpa.length === 0) {
        prikaz.innerHTML = "<p>Vaša korpa je trenutno prazna.</p>";
    }

    korpa.forEach((proizvod, index) => {
        ukupno += proizvod.cena * proizvod.kolicina;

        prikaz.innerHTML += `
            <div class="stavka-korpe">
                <img src="${proizvod.slika}" alt="${proizvod.naziv}">
                <div class="podaci-proizvoda">
                    <h3>${proizvod.naziv}</h3>
                    <p>Cena: ${proizvod.cena} RSD</p>
                    <p>Količina: ${proizvod.kolicina}</p>
                    <button onclick="ukloniIzKorpe(${index})">Ukloni</button>
                </div>
            </div>
        `;
    });

    document.getElementById("ukupnaCena").textContent =
        "Ukupno: " + ukupno + " RSD";
}

function ukloniIzKorpe(index) {
    let korpa = JSON.parse(localStorage.getItem("korpa")) || [];

    korpa.splice(index, 1);

    localStorage.setItem("korpa", JSON.stringify(korpa));

    prikaziKorpu();
}

prikaziKorpu();
