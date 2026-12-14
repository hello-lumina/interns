import { test, expect } from '@playwright/test';

test('pokazuje strone z lista miejsc', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByRole('heading', { name: 'Moje miejsca' })).toBeVisible();
    await expect(page.getByText('Latarnia morska')).toBeVisible();
});

test('dodaje nowe miejsce', async ({ page }) => {
    await page.goto('/');

    await page.getByLabel('Nazwa miejsca').fill('Ratusz w Elblągu');
    await page.getByLabel('Kategoria').selectOption('architecture');
    await page.getByRole('button', { name: 'Dodaj' }).click();

    await expect(page.getByText('Ratusz w Elblągu')).toBeVisible();
    await expect(page.getByText('Liczba miejsc: 4')).toBeVisible();
    await expect(page.getByLabel('Nazwa miejsca')).toHaveValue('');
});

test('usuwa miejsce', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('button', { name: 'Usuń: Latarnia morska' }).click();

    await expect(page.getByText('Latarnia morska')).not.toBeVisible();
    await expect(page.getByText('Liczba miejsc: 2')).toBeVisible();
});

test('oznacza miejsce jako ulubione', async ({ page }) => {
    await page.goto('/');

    const star = page.getByRole('button', { name: 'Ulubione: Latarnia morska' });

    await expect(star).toHaveAttribute('aria-pressed', 'false');
    await star.click();
    await expect(star).toHaveAttribute('aria-pressed', 'true');
});

test('wyszukuje miejsca po nazwie', async ({ page }) => {
    await page.goto('/');

    await page.getByLabel('Szukaj').fill('wiadukt');

    await expect(page.getByText('Stary wiadukt')).toBeVisible();
    await expect(page.getByText('Latarnia morska')).not.toBeVisible();
    await expect(page.getByText('Leśne jezioro')).not.toBeVisible();
});

test('filtruje tylko ulubione', async ({ page }) => {
    await page.goto('/');

    await page.getByLabel('Tylko ulubione').check();

    await expect(page.getByText('Stary wiadukt')).toBeVisible();
    await expect(page.getByText('Latarnia morska')).not.toBeVisible();
    await expect(page.getByText('Leśne jezioro')).not.toBeVisible();
});

test('zapisuje miejsca w localStorage', async ({ page }) => {
    await page.goto('/');

    await page.getByLabel('Nazwa miejsca').fill('Ratusz w Elblągu');
    await page.getByRole('button', { name: 'Dodaj' }).click();

    const saved = await page.evaluate(() => localStorage.getItem('places'));
    expect(saved).toContain('Ratusz w Elblągu');

    await page.reload();

    await expect(page.getByText('Ratusz w Elblągu')).toBeVisible();
});

test('odczytuje miejsca z localStorage', async ({ page }) => {
    await page.goto('/');

    await page.evaluate(() => {
        localStorage.setItem('places', JSON.stringify([
            { id: 1, name: 'Test miejsce', favorite: true, category: 'nature' },
        ]));
    });

    await page.reload();

    await expect(page.getByText('Test miejsce')).toBeVisible();
    await expect(page.getByText('Latarnia morska')).not.toBeVisible();
    await expect(page.getByText('Liczba miejsc: 1')).toBeVisible();
});

test('nie dodaje miejsca z pustą nazwą', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('button', { name: 'Dodaj' }).click();
    await expect(page.getByText('Liczba miejsc: 3')).toBeVisible();

    await page.getByLabel('Nazwa miejsca').fill('   ');
    await page.getByRole('button', { name: 'Dodaj' }).click();
    await expect(page.getByText('Liczba miejsc: 3')).toBeVisible();
});