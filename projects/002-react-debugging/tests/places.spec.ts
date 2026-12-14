import { test, expect } from '@playwright/test';

test('pokazuje strone z lista miejsc', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { name: 'Moje miejsca' })).toBeVisible();
  await expect(page.getByText('Latarnia morska')).toBeVisible();
});