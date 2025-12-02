const { test, expect } = require('@playwright/test');

test.describe('Amazon Clone App', () => {
  test('should load the homepage', async ({ page }) => {
    await page.goto('/');

    // Check if the page loaded
    await expect(page).toHaveTitle(/React App/);
  });

  test('should display the header', async ({ page }) => {
    await page.goto('/');

    // Check if header exists
    const header = page.locator('.header');
    await expect(header).toBeVisible();
  });

  test('should display Amazon logo', async ({ page }) => {
    await page.goto('/');

    // Check if logo exists
    const logo = page.locator('.header__logo');
    await expect(logo).toBeVisible();
  });

  test('should display search bar', async ({ page }) => {
    await page.goto('/');

    // Check if search input exists
    const searchInput = page.locator('.header__searchInput');
    await expect(searchInput).toBeVisible();

    // Test typing in search
    await searchInput.fill('laptop');
    await expect(searchInput).toHaveValue('laptop');
  });

  test('should display navigation options', async ({ page }) => {
    await page.goto('/');

    // Check navigation items
    const nav = page.locator('.header__nav');
    await expect(nav).toBeVisible();

    // Check for "Sign in" text
    await expect(page.locator('text=Sign in')).toBeVisible();

    // Check for "Returns & Orders" text
    await expect(page.locator('text=Returns')).toBeVisible();

    // Check for "Prime" text
    await expect(page.locator('text=Prime')).toBeVisible();
  });
});
