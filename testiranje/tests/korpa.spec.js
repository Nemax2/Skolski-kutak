import { test, expect } from '@playwright/test';

test('Stranica korpe se pravilno prikazuje', async ({ page }) => {
    await page.goto('/korpa.html');

await expect(page).toHaveTitle(/Moja korpa/);
});
test('Proizvod se pravilno prikazuje u korpi i računa se ukupna cena', async ({ page }) => {

    await page.route('**/api/proizvodi', async route => {
        await route.fulfill({
            json: [
                {
                    id: 1,
                    naziv: 'Sveska',
                    cena: 100,
                    slika: 'slike/sveska.jpg'
                }
            ]
        });
    });

    await page.addInitScript(() => {
        localStorage.setItem('korpa', JSON.stringify([
            {
                proizvodId: 1,
                naziv: 'Sveska',
                cena: 100,
                slika: 'slike/sveska.jpg',
                kolicina: 2
            }
        ]));
    });

    await page.goto('/korpa.html');

    await expect(page.locator('#proizvodiUKorpi'))
        .toContainText('Sveska');

    await expect(page.locator('#ukupnaCena'))
        .toHaveText('Ukupno: 200 RSD');
});
test('Promena količine proizvoda ažurira ukupnu cenu', async ({ page }) => {

    await page.route('**/api/proizvodi', async route => {
        await route.fulfill({
            json: [
                {
                    id: 1,
                    naziv: 'Sveska',
                    cena: 100,
                    slika: 'slike/sveska.jpg'
                }
            ]
        });
    });

    await page.addInitScript(() => {
        localStorage.setItem('korpa', JSON.stringify([
            {
                proizvodId: 1,
                naziv: 'Sveska',
                cena: 100,
                slika: 'slike/sveska.jpg',
                kolicina: 2
            }
        ]));
    });

    await page.goto('/korpa.html');

    await expect(page.locator('#ukupnaCena'))
        .toHaveText('Ukupno: 200 RSD');

    await page.locator('#proizvodiUKorpi input[type="number"]')
        .fill('3');

    await page.locator('#proizvodiUKorpi input[type="number"]')
        .press('Tab');

    await expect(page.locator('#ukupnaCena'))
        .toHaveText('Ukupno: 300 RSD');
});
test('Uklanjanje proizvoda iz korpe', async ({ page }) => {

    await page.route('**/api/proizvodi', async route => {
        await route.fulfill({
            json: [
                {
                    id: 1,
                    naziv: 'Sveska',
                    cena: 100,
                    slika: 'slike/sveska.jpg'
                }
            ]
        });
    });

    await page.addInitScript(() => {
        localStorage.setItem('korpa', JSON.stringify([
            {
                proizvodId: 1,
                naziv: 'Sveska',
                cena: 100,
                slika: 'slike/sveska.jpg',
                kolicina: 2
            }
        ]));
    });

    await page.goto('/korpa.html');

    await page.getByRole('button', { name: 'Ukloni' }).click();

    await expect(page.locator('#proizvodiUKorpi'))
        .toContainText('Vaša korpa je trenutno prazna.');

    await expect(page.locator('#ukupnaCena'))
        .toHaveText('Ukupno: 0 RSD');
});
test('Poručivanje prazne korpe prikazuje upozorenje', async ({ page }) => {

    await page.addInitScript(() => {
        localStorage.setItem('korpa', JSON.stringify([]));
    });

    page.on('dialog', async dialog => {
        expect(dialog.message()).toBe('Vaša korpa je prazna!');
        await dialog.accept();
    });

    await page.goto('/korpa.html');

    await page.getByRole('button', { name: 'Poruči proizvode' }).click();
});
