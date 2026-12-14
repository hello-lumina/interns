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