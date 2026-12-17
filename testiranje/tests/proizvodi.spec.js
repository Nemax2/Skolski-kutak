import { test, expect } from '@playwright/test';

test('Stranica proizvoda se pravilno prikazuje', async ({ page }) => {
    await page.goto('/proizvodi.html');

    await expect(page).toHaveTitle('Proizvodi - Školski kutak');

    await expect(
        page.getByRole('heading', { name: 'Naši proizvodi' })
    ).toBeVisible();

expect(
    await page.locator('.proizvod').count()
).toBeGreaterThanOrEqual(15);

    await expect(
        page.getByRole('heading', { name: 'Sveska A4 na linije' })
    ).toBeVisible();

    await expect(
        page.getByRole('button', { name: 'Dodaj u korpu' }).first()
    ).toBeVisible();
});
test('Dodavanje proizvoda u korpu', async ({ page }) => {
    await page.goto('/proizvodi.html');
    console.log('URL:', page.url());
console.log('Naslov:', await page.title());
console.log('Broj polja:', await page.locator('input[type="number"]').count());
console.log(
    'ID-jevi polja:',
    await page.locator('input[type="number"]').evaluateAll(
        polja => polja.map(polje => polje.id)
    )
);

    await page.locator('#kolicina1').fill('2');

    await page.getByRole('button', { name: 'Dodaj u korpu' }).first().click();

   await page.waitForFunction(() => {
    const korpa = JSON.parse(localStorage.getItem('korpa')) || [];
    return korpa.length > 0;
});

const korpa = await page.evaluate(() => {
    return JSON.parse(localStorage.getItem('korpa')) || [];
});

expect(korpa.length).toBeGreaterThan(0);
});