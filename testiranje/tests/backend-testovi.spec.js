
const { test, expect } = require('@playwright/test');

test('Backend uspešno vraća sve proizvode', async ({ request }) => {
    const odgovor = await request.get('/api/proizvodi');

    expect(odgovor.status()).toBe(200);

    const proizvodi = await odgovor.json();

    expect(Array.isArray(proizvodi)).toBe(true);
});
test('Backend uspešno vraća jedan proizvod', async ({ request }) => {
    const sviProizvodi = await request.get('/api/proizvodi');
    const proizvodi = await sviProizvodi.json();

    expect(proizvodi.length).toBeGreaterThan(0);

    const id = proizvodi[0].id;

    const odgovor = await request.get(`/api/proizvodi/${id}`);

    expect(odgovor.status()).toBe(200);

    const proizvod = await odgovor.json();

    expect(proizvod.id).toBe(id);
});
test('Backend vraća grešku za nepostojeći proizvod', async ({ request }) => {
    const odgovor = await request.get('/api/proizvodi/999999');

    expect(odgovor.status()).toBe(404);

    const podaci = await odgovor.json();

    expect(podaci.poruka).toBe('Proizvod nije pronađen.');
});

test('Administrator uspešno dodaje proizvod preko API-ja', async ({ request }) => {

    // Prijava administratora
    const prijava = await request.post('/api/prijava', {
        data: {
            email: 'admin@skolskikutak.rs',
            lozinka: 'Admin123!'
        }
    });

    console.log('Status prijave:', prijava.status());
    console.log('Odgovor prijave:', await prijava.json());

    expect(prijava.status()).toBe(200);

    const podaciPrijave = await prijava.json();
    const token = podaciPrijave.token;

    expect(token).toBeTruthy();

    // Dodavanje novog proizvoda
    const odgovor = await request.post('/api/proizvodi', {
        headers: {
            Authorization: `Bearer ${token}`
        },
        data: {
            naziv: 'Test proizvod',
            cena: 150,
            slika: 'test.jpg'
        }
    });

    expect(odgovor.status()).toBe(201);

    const rezultat = await odgovor.json();

    expect(rezultat.proizvod.naziv).toBe('Test proizvod');
});
test('Administrator uspešno menja i briše proizvod preko API-ja', async ({ request }) => {

    // Prijava administratora
    const prijava = await request.post('/api/prijava', {
        data: {
            email: 'admin@skolskikutak.rs',
            lozinka: 'Admin123!'
        }
    });

    const podaciPrijave = await prijava.json();

    expect(prijava.status()).toBe(200);

    const token = podaciPrijave.token;

    // Dodavanje proizvoda za testiranje
    const dodavanje = await request.post('/api/proizvodi', {
        headers: {
            Authorization: `Bearer ${token}`
        },
        data: {
            naziv: 'Proizvod za izmenu i brisanje',
            cena: 200,
            slika: 'test.jpg'
        }
    });

    expect(dodavanje.status()).toBe(201);

    const podaciProizvoda = await dodavanje.json();
    const id = podaciProizvoda.proizvod.id;

    // Izmena proizvoda
    const izmena = await request.put(`/api/proizvodi/${id}`, {
        headers: {
            Authorization: `Bearer ${token}`
        },
        data: {
            naziv: 'Izmenjen test proizvod',
            cena: 300
        }
    });

    expect(izmena.status()).toBe(200);

    const izmenjeniProizvod = await izmena.json();

    expect(izmenjeniProizvod.proizvod.naziv).toBe('Izmenjen test proizvod');
    expect(izmenjeniProizvod.proizvod.cena).toBe(300);

    // Brisanje proizvoda
    const brisanje = await request.delete(`/api/proizvodi/${id}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    expect(brisanje.status()).toBe(200);
});
test('Običan korisnik ne može da dodaje proizvode preko API-ja', async ({ request }) => {

    // Generisanje jedinstvenog email-a
    const email = `test${Date.now()}@gmail.com`;

    // Registracija običnog korisnika
    const registracija = await request.post('/api/registracija', {
        data: {
            ime: 'Test',
            prezime: 'Korisnik',
            email: email,
            lozinka: 'Test123!'
        }
    });

    expect(registracija.status()).toBe(201);

    // Prijava običnog korisnika
const prijava = await request.post('/api/prijava', {
    data: {
        email: email,
        lozinka: 'Test123!'
    }
});

console.log('Status registracije:', registracija.status());
console.log('Odgovor registracije:', await registracija.json());

console.log('Status prijave:', prijava.status());
console.log('Odgovor prijave:', await prijava.json());

expect(prijava.status()).toBe(200);

    const podaciPrijave = await prijava.json();
    const token = podaciPrijave.token;

    expect(token).toBeTruthy();

    // Pokušaj dodavanja proizvoda
    const odgovor = await request.post('/api/proizvodi', {
        headers: {
            Authorization: `Bearer ${token}`
        },
        data: {
            naziv: 'Nedozvoljen proizvod',
            cena: 100,
            slika: 'test.jpg'
        }
    });

    // Očekujemo zabranu pristupa
    expect(odgovor.status()).toBe(403);
});
test('Običan korisnik ne može da menja i briše proizvode preko API-ja', async ({ request }) => {

    // Generisanje jedinstvenog email-a
    const email = `test${Date.now()}@gmail.com`;

    // Registracija običnog korisnika
    const registracija = await request.post('/api/registracija', {
        data: {
            ime: 'Test',
            prezime: 'Korisnik',
            email: email,
            lozinka: 'Test123!'
        }
    });

    expect(registracija.status()).toBe(201);

    // Prijava običnog korisnika
    const prijava = await request.post('/api/prijava', {
        data: {
            email: email,
            lozinka: 'Test123!'
        }
    });

    expect(prijava.status()).toBe(200);

    const podaciPrijave = await prijava.json();
    const token = podaciPrijave.token;

    // Pronalazak postojećeg proizvoda
    const sviProizvodi = await request.get('/api/proizvodi');
    const proizvodi = await sviProizvodi.json();

    expect(proizvodi.length).toBeGreaterThan(0);

    const id = proizvodi[0].id;

    // Pokušaj izmene proizvoda
    const izmena = await request.put(`/api/proizvodi/${id}`, {
        headers: {
            Authorization: `Bearer ${token}`
        },
        data: {
            naziv: 'Nedozvoljena izmena',
            cena: 500
        }
    });

    expect(izmena.status()).toBe(403);

    // Pokušaj brisanja proizvoda
    const brisanje = await request.delete(`/api/proizvodi/${id}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    expect(brisanje.status()).toBe(403);
});
test('Prijavljeni korisnik uspešno kreira porudžbinu preko API-ja', async ({ request }) => {

    // Prijava korisnika
    const email = `porudzbina${Date.now()}@gmail.com`;

    const registracija = await request.post('/api/registracija', {
        data: {
            ime: 'Test',
            prezime: 'Kupac',
            email: email,
            lozinka: 'Test123!'
        }
    });

    expect(registracija.status()).toBe(201);

    const prijava = await request.post('/api/prijava', {
        data: {
            email: email,
            lozinka: 'Test123!'
        }
    });

    expect(prijava.status()).toBe(200);

    const podaciPrijave = await prijava.json();
    const token = podaciPrijave.token;

    // Učitavanje postojećih proizvoda
    const odgovorProizvoda = await request.get('/api/proizvodi');
    const proizvodi = await odgovorProizvoda.json();

    expect(proizvodi.length).toBeGreaterThan(0);

    const proizvod = proizvodi.find(p => p.stanje > 0);

    expect(proizvod).toBeTruthy();

    // Kreiranje porudžbine
    const odgovor = await request.post('/api/porudzbine', {
        headers: {
            Authorization: `Bearer ${token}`
        },
        data: {
            proizvodi: [
                {
                    proizvodId: proizvod.id,
                    kolicina: 1
                }
            ]
        }
    });

    expect(odgovor.status()).toBe(201);

    const rezultat = await odgovor.json();

    expect(rezultat.porudzbina).toBeTruthy();
    expect(rezultat.porudzbina.ukupnaCena).toBe(proizvod.cena);
    expect(rezultat.porudzbina.stavke.length).toBe(1);
});
test('Neprijavljen korisnik ne može da kreira porudžbinu', async ({ request }) => {

    const odgovor = await request.post('/api/porudzbine', {
        data: {
            proizvodi: [
                {
                    proizvodId: 1,
                    kolicina: 1
                }
            ]
        }
    });

    expect(odgovor.status()).toBe(401);
});
test('Korisnik ne može da kreira porudžbinu sa praznom korpom', async ({ request }) => {

    const email = `prazna${Date.now()}@gmail.com`;

    await request.post('/api/registracija', {
        data: {
            ime: 'Test',
            prezime: 'Kupac',
            email: email,
            lozinka: 'Test123!'
        }
    });

    const prijava = await request.post('/api/prijava', {
        data: {
            email: email,
            lozinka: 'Test123!'
        }
    });

    const podaciPrijave = await prijava.json();
    const token = podaciPrijave.token;

    const odgovor = await request.post('/api/porudzbine', {
        headers: {
            Authorization: `Bearer ${token}`
        },
        data: {
            proizvodi: []
        }
    });

    expect(odgovor.status()).toBe(400);

    const rezultat = await odgovor.json();

    expect(rezultat.poruka).toBe('Korpa je prazna.');
});
test('Korisnik može da pregleda svoje porudžbine', async ({ request }) => {

    const email = `mojeporudzbine${Date.now()}@gmail.com`;

    // Registracija korisnika
    await request.post('/api/registracija', {
        data: {
            ime: 'Test',
            prezime: 'Kupac',
            email: email,
            lozinka: 'Test123!'
        }
    });

    // Prijava korisnika
    const prijava = await request.post('/api/prijava', {
        data: {
            email: email,
            lozinka: 'Test123!'
        }
    });

    const podaciPrijave = await prijava.json();
    const token = podaciPrijave.token;

    // Učitavanje ličnih porudžbina
    const odgovor = await request.get('/api/porudzbine/moje', {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    expect(odgovor.status()).toBe(200);

    const porudzbine = await odgovor.json();

    expect(Array.isArray(porudzbine)).toBe(true);
});
test('Običan korisnik ne može da pregleda sve porudžbine', async ({ request }) => {

    const email = `obican${Date.now()}@gmail.com`;

    await request.post('/api/registracija', {
        data: {
            ime: 'Test',
            prezime: 'Korisnik',
            email: email,
            lozinka: 'Test123!'
        }
    });

    const prijava = await request.post('/api/prijava', {
        data: {
            email: email,
            lozinka: 'Test123!'
        }
    });

    const podaciPrijave = await prijava.json();
    const token = podaciPrijave.token;

    const odgovor = await request.get('/api/porudzbine', {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    expect(odgovor.status()).toBe(403);
});