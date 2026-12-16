
async function sinhronizujKorpuSaBazom() {
    let korpa = JSON.parse(localStorage.getItem("korpa")) || [];

    const proizvodi = await dohvatiProizvodeIzBaze();

    korpa = korpa.map(stavka => {
        const proizvod = proizvodi.find(
            p => p.id === stavka.proizvodId ||
                 p.naziv === stavka.naziv
        );

        if (!proizvod) {
            return stavka;
        }

        return {
            proizvodId: proizvod.id,
            naziv: proizvod.naziv,
            cena: proizvod.cena,
            slika: proizvod.slika,
            kolicina: stavka.kolicina
        };
    });

    localStorage.setItem("korpa", JSON.stringify(korpa));

    return korpa;
}

async function prikaziKorpu() {
    const prikaz = document.getElementById("proizvodiUKorpi");
    const ukupnoElement = document.getElementById("ukupnaCena");

    try {
        const korpa = await sinhronizujKorpuSaBazom();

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

                        <label>Količina:</label>

                        <input
                            type="number"
                            min="1"
                            value="${proizvod.kolicina}"
                            onchange="promeniKolicinu(${index}, this.value)"
                        >

                        <button onclick="ukloniIzKorpe(${index})">
                            Ukloni
                        </button>
                    </div>
                </div>
            `;
        });

        ukupnoElement.textContent = "Ukupno: " + ukupno + " RSD";

    } catch (error) {
        prikaz.innerHTML = "<p>Greška prilikom učitavanja korpe.</p>";
        console.error(error);
    }
}

function promeniKolicinu(index, novaKolicina) {
    let korpa = JSON.parse(localStorage.getItem("korpa")) || [];

    novaKolicina = Number(novaKolicina);

    if (!Number.isInteger(novaKolicina) || novaKolicina < 1) {
        alert("Količina mora biti najmanje 1.");
        prikaziKorpu();
        return;
    }

    korpa[index].kolicina = novaKolicina;

    localStorage.setItem("korpa", JSON.stringify(korpa));

    prikaziKorpu();
}

function ukloniIzKorpe(index) {
    let korpa = JSON.parse(localStorage.getItem("korpa")) || [];

    korpa.splice(index, 1);

    localStorage.setItem("korpa", JSON.stringify(korpa));

    prikaziKorpu();
}

async function posaljiPorudzbinu() {
    const korpa = JSON.parse(localStorage.getItem("korpa")) || [];

    if (korpa.length === 0) {
        alert("Vaša korpa je prazna!");
        return;
    }

    if (!dohvatiToken()) {
        alert("Morate se prijaviti da biste poručili proizvode.");
        window.location.href = "prijava.html";
        return;
    }

    try {
        const rezultat = await apiFetch("/porudzbine", {
            method: "POST",
            body: JSON.stringify({
                proizvodi: korpa.map(proizvod => ({
                    proizvodId: proizvod.proizvodId,
                    kolicina: proizvod.kolicina
                }))
            })
        });

        alert(rezultat.poruka);

        localStorage.removeItem("korpa");

        prikaziKorpu();

    } catch (error) {
        alert(error.message);
    }
}

prikaziKorpu();
