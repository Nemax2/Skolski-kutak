import { test, expect } from '@playwright/test';

test('Stranica za prijavu se pravilno prikazuje', async ({ page }) => {
    await page.goto('/prijava.html');

    await expect(page).toHaveTitle('Prijava - Školski kutak');

    await expect(
        page.getByRole('heading', { name: 'Prijava na nalog' })
    ).toBeVisible();

    await expect(
        page.getByLabel('E-mail adresa:')
    ).toBeVisible();

    await expect(
        page.getByLabel('Lozinka:')
    ).toBeVisible();

    await expect(
        page.getByRole('button', { name: 'Prijavi se' })
    ).toBeVisible();

    await expect(
        page.getByRole('link', { name: 'Registrujte se' })
    ).toBeVisible();
});
test('Prijava sa pogrešnom lozinkom prikazuje grešku', async ({ page }) => {
    await page.goto('/prijava.html');

    await page.getByLabel('E-mail adresa:').fill('admin@skolskikutak.rs');

    await page.getByLabel('Lozinka:').fill('Pogresna123');

    await page.getByRole('button', { name: 'Prijavi se' }).click();

    await expect(
        page.getByText('Pogrešan email ili lozinka.')
    ).toBeVisible();

    await expect(page).toHaveURL(/prijava\.html/);
});
test('Uspešna prijava administratora', async ({ page }) => {
    await page.goto('/prijava.html');

    await page.getByLabel('E-mail adresa:')
        .fill('admin@skolskikutak.rs');

    await page.getByLabel('Lozinka:')
        .fill('Admin123!');

    await page.getByRole('button', { name: 'Prijavi se' }).click();

    await expect(page).toHaveURL(/proizvodi\.html/);

    await expect.poll(async () => {
        return page.evaluate(() =>
            localStorage.getItem('skolskiKutakToken')
        );
    }).not.toBeNull();
});