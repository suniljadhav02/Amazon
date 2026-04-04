const { test, expect } = require ('@playwright/test');

test('has title', async ({ page }) => {
  await page.goto('https://www.demoblaze.com/index.html');
  const pagetitle = page.title();
  console.log('Page title is', pagetitle)

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle('STORE');
});