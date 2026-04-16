import { test, expect } from '@playwright/test';

test('Client Work page navigation from Services menu', async ({ page }) => {
  await page.goto('/');

  // Cookie banner can appear depending on region/session.
  const acceptCookies = page.getByRole('button', { name: /accept all/i });
  if (await acceptCookies.count()) {
    await acceptCookies.first().click();
  }

  // Use the header (banner) context to avoid matching duplicate "Services" links.
  await page
    .getByRole('banner')
    .getByRole('link', { name: 'Services', exact: true })
    .click();

  await page.getByRole('link', { name: 'Explore Our Client Work' }).click();

  await expect(page).toHaveURL(/\/services\/client-work/);
  await expect(page.getByRole('heading', { name: 'Client Work', level: 1 })).toBeVisible();
});