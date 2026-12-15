const { expect, test } = require('@playwright/test');

const sections = {
  Overview: 'overview',
  Features: 'features',
  'Real world': 'real-world',
  Karma: 'karma',
  Videos: 'videos',
  'OASIS integration': 'oasis',
  Roadmap: 'roadmap',
};

test.beforeEach(async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
});

test('menu is reachable by keyboard and Escape returns focus', async ({ page }) => {
  const menu = page.getByRole('button', { name: 'Navigation menu' });
  const overview = page.locator('#site-navigation').getByRole('link', { name: 'Overview' });
  await expect(overview).toHaveCount(0);
  await menu.focus();
  await menu.press('Enter');
  await expect(menu).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Tab');
  await expect(overview).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
  await expect(menu).toBeFocused();
  await expect(overview).toHaveCount(0);
});

test('every section link takes the reader to its destination', async ({ page }) => {
  const menu = page.getByRole('button', { name: 'Navigation menu' });
  const navigation = page.locator('#site-navigation');
  for (const [name, id] of Object.entries(sections)) {
    await menu.click();
    await navigation.getByRole('link', { name, exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`#${id}$`));
    await expect(page.locator(`#${id}`)).toBeFocused();
    await expect(menu).toHaveAttribute('aria-expanded', 'false');
  }
});
