import { test, expect } from '@playwright/test';

test('Stranica za registraciju se pravilno prikazuje', async ({ page }) => {
    await page.goto('/registracija.html');

    await expect(page).toHaveTitle('Registracija - Školski kutak');

    await expect(
        page.getByRole('heading', { name: 'Registracija' })
    ).toBeVisible();

    await expect(page.locator('#ime')).toBeVisible();
    await expect(page.locator('#prezime')).toBeVisible();
    await expect(page.locator('#email')).toBeVisible();
    await expect(page.locator('#lozinka')).toBeVisible();
    await expect(page.locator('#potvrda')).toBeVisible();

    await expect(
        page.getByRole('button', { name: 'Registruj se' })
    ).toBeVisible();

    await expect(
        page.getByRole('link', { name: 'Prijavite se' })
    ).toBeVisible();
});
test('Registracija sa neispravnom lozinkom prikazuje grešku', async ({ page }) => {
    await page.goto('/registracija.html');

    await page.locator('#ime').fill('Marko');
    await page.locator('#prezime').fill('Markovic');
    await page.locator('#email').fill('marko123@example.com');
    await page.locator('#lozinka').fill('12345');
    await page.locator('#potvrda').fill('12345');

    await page.getByRole('button', { name: 'Registruj se' }).click();

    await expect(
        page.getByText('Lozinka mora imati najmanje 6 karaktera.')
    ).toBeVisible();
});
test('Registracija sa različitim lozinkama prikazuje grešku', async ({ page }) => {
    await page.goto('/registracija.html');

    await page.locator('#ime').fill('Marko');
    await page.locator('#prezime').fill('Markovic');
    await page.locator('#email').fill('marko456@example.com');
    await page.locator('#lozinka').fill('Lozinka123');
    await page.locator('#potvrda').fill('DrugaLozinka123');

    await page.getByRole('button', { name: 'Registruj se' }).click();

    await expect(
        page.getByText('Lozinke se ne podudaraju.')
    ).toBeVisible();
});
test('Uspešna registracija novog korisnika', async ({ page }) => {
    const email = `korisnik${Date.now()}@example.com`;

    await page.goto('/registracija.html');

    await page.locator('#ime').fill('Marko');
    await page.locator('#prezime').fill('Markovic');
    await page.locator('#email').fill(email);
    await page.locator('#lozinka').fill('Lozinka123');
    await page.locator('#potvrda').fill('Lozinka123');

    await page.getByRole('button', { name: 'Registruj se' }).click();

    await expect(
        page.getByText('Registracija je uspešna!')
    ).toBeVisible();

    await expect(page).toHaveURL(/prijava\.html/, {
        timeout: 5000
    });
});
test('Registracija sa postojećom email adresom prikazuje grešku', async ({ page }) => {
    await page.goto('/registracija.html');

    await page.locator('#ime').fill('Admin');
    await page.locator('#prezime').fill('Admin');
    await page.locator('#email').fill('admin@skolskikutak.rs');
    await page.locator('#lozinka').fill('Admin123!');
    await page.locator('#potvrda').fill('Admin123!');

    await page.getByRole('button', { name: 'Registruj se' }).click();

    await expect(
        page.getByText('Korisnik sa ovim email-om već postoji.')
    ).toBeVisible();
});