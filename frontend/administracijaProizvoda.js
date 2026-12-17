
document.addEventListener("DOMContentLoaded", async function () {
    const adminPanel = document.getElementById("adminPanel");
    const forma = document.getElementById("formaNovogProizvoda");
    const listaProizvoda = document.querySelector(".proizvodi");

    const administrator = korisnikJeAdmin();

    // Prikaz administratorskog panela
    if (adminPanel) {
        adminPanel.style.display = administrator ? "block" : "none";
    }

    // Učitavanje proizvoda iz baze
    async function ucitajProizvode() {
        try {
            const proizvodi = await apiFetch("/proizvodi");

            listaProizvoda.innerHTML = "";

          proizvodi.forEach((proizvod, indeks) => {
                const kartica = document.createElement("div");
                kartica.className = "proizvod";

                const slika = document.createElement("img");
                slika.src = proizvod.slika;
                slika.alt = proizvod.naziv;

                const naziv = document.createElement("h3");
                naziv.textContent = proizvod.naziv;

                const cena = document.createElement("p");
                cena.textContent = proizvod.cena + " RSD";

                const stanje = document.createElement("p");
                stanje.textContent = "Na stanju: " + proizvod.stanje;

              const labela = document.createElement("label");
labela.textContent = "Količina:";
labela.htmlFor = `kolicina${indeks + 1}`;

const kolicina = document.createElement("input");
kolicina.type = "number";
kolicina.id = `kolicina${indeks + 1}`;
kolicina.min = "1";
kolicina.value = "1";

                const dodaj = document.createElement("button");
                dodaj.textContent = "Dodaj u korpu";

                dodaj.onclick = function () {
                    dodajUKorpu(
                        proizvod.naziv,
                        proizvod.cena,
                        proizvod.slika,
                        kolicina.value
                    );
                };

                kartica.append(slika, naziv, cena, stanje, labela, kolicina, dodaj);

                // Dugme za brisanje vide samo administratori
                if (administrator) {
                    const obrisi = document.createElement("button");
                    obrisi.textContent = "Ukloni proizvod";
                    obrisi.className = "ukloni-proizvod";

                    obrisi.onclick = async function () {
                        if (!confirm("Da li ste sigurni da želite da obrišete proizvod?")) {
                            return;
                        }

                        try {
                            const rezultat = await apiFetch(
                                "/proizvodi/" + proizvod.id,
                                { method: "DELETE" }
                            );

                            alert(rezultat.poruka);
                            await ucitajProizvode();

                        } catch (error) {
                            alert(error.message);
                        }
                    };

                    kartica.appendChild(obrisi);
                }

                listaProizvoda.appendChild(kartica);
            });

        } catch (error) {
            console.error(error);
            alert("Greška prilikom učitavanja proizvoda.");
        }
    }

    // Dodavanje novog proizvoda
    if (forma) {
        forma.addEventListener("submit", async function (event) {
            event.preventDefault();

            if (!administrator) {
                alert("Nemate administratorska ovlašćenja.");
                return;
            }

            const naziv = document.getElementById("nazivNovog").value;
            const cena = Number(document.getElementById("cenaNovog").value);
            const slika = document.getElementById("slikaNovog").value;

            try {
                const rezultat = await apiFetch("/proizvodi", {
                    method: "POST",
                    body: JSON.stringify({
                        naziv,
                        cena,
                        slika
                    })
                });

                alert(rezultat.poruka);

                forma.reset();
                await ucitajProizvode();

            } catch (error) {
                alert(error.message);
            }
        });
    }

    await ucitajProizvode();
});
