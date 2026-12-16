
function prikaziPoruku(forma, poruka, uspesno = false) {
    let element = forma.querySelector(".poruka-forme");

    if (!element) {
        element = document.createElement("p");
        element.className = "poruka-forme";
        element.setAttribute("role", "status");
        element.setAttribute("aria-live", "polite");

        forma.appendChild(element);
    }

    element.textContent = poruka;

    element.style.color = uspesno
        ? "#287a45"
        : "#b3261e";

    element.style.marginTop = "12px";
}

document.addEventListener("DOMContentLoaded", () => {

    const formaPrijave =
        document.querySelector("#formaPrijave");

    const formaRegistracije =
        document.querySelector("#formaRegistracije");


    if (formaPrijave) {

        formaPrijave.addEventListener("submit", async (event) => {

            event.preventDefault();

            const email =
                document.querySelector("#email").value.trim();

            const lozinka =
                document.querySelector("#lozinka").value;

            const dugme =
                formaPrijave.querySelector('button[type="submit"]');

            dugme.disabled = true;
            dugme.textContent = "Prijavljivanje...";

            try {

                const rezultat = await apiFetch("/prijava", {
                    method: "POST",
                    body: JSON.stringify({
                        email,
                        lozinka
                    })
                });

                sacuvajSesiju(
                    rezultat.token,
                    rezultat.korisnik
                );

                prikaziPoruku(
                    formaPrijave,
                    rezultat.poruka,
                    true
                );

                // Preusmeravanje nakon prijave
                setTimeout(() => {
                    window.location.href = "proizvodi.html";
                }, 700);

            } catch (greska) {

                prikaziPoruku(
                    formaPrijave,
                    greska.message
                );

            } finally {

                dugme.disabled = false;
                dugme.textContent = "Prijavi se";

            }

        });

    }


    if (formaRegistracije) {

        formaRegistracije.addEventListener("submit", async (event) => {

            event.preventDefault();

            const ime =
                document.querySelector("#ime").value.trim();

            const prezime =
                document.querySelector("#prezime").value.trim();

            const email =
                document.querySelector("#email").value.trim();

            const lozinka =
                document.querySelector("#lozinka").value;

            const potvrda =
                document.querySelector("#potvrda").value;

            const dugme =
                formaRegistracije.querySelector('button[type="submit"]');

            if (lozinka !== potvrda) {

                prikaziPoruku(
                    formaRegistracije,
                    "Lozinke se ne podudaraju."
                );

                return;
            }

            if (lozinka.length < 6) {

                prikaziPoruku(
                    formaRegistracije,
                    "Lozinka mora imati najmanje 6 karaktera."
                );

                return;
            }

            dugme.disabled = true;
            dugme.textContent = "Registracija...";

            try {

                const rezultat = await apiFetch("/registracija", {
                    method: "POST",
                    body: JSON.stringify({
                        ime,
                        prezime,
                        email,
                        lozinka
                    })
                });

                prikaziPoruku(
                    formaRegistracije,
                    rezultat.poruka,
                    true
                );

                formaRegistracije.reset();

                setTimeout(() => {
                    window.location.href = "prijava.html";
                }, 1000);

            } catch (greska) {

                prikaziPoruku(
                    formaRegistracije,
                    greska.message
                );

            } finally {

                dugme.disabled = false;
                dugme.textContent = "Registruj se";

            }

        });

    }


    const korisnik = dohvatiKorisnika();

    const linkoviNavigacije =
        document.querySelectorAll("nav a");

    if (korisnik) {

        linkoviNavigacije.forEach((link) => {

            const odrediste = link.getAttribute("href");

            if (
                odrediste === "prijava.html" ||
                odrediste === "login.html"
            ) {

                link.textContent = "Odjava";
                link.href = "#";

                link.addEventListener("click", (event) => {

                    event.preventDefault();

                    obrisiSesiju();

                    window.location.href = "index.html";

                });

            }

        });

    }

});
