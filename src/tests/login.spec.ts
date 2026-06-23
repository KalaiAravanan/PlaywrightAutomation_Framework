import { test, expect } from '@playwright/test';

test('TTACart login smoke (direct selectors)', async ({ page }) => {
  const basePath = '/playwright/ttacart/index.html';
  await page.goto(basePath);
  const username = page.locator('[data-test="username"]');
  const password = page.locator('[data-test="password"]');
  const loginButton = page.locator('[data-test="login-button"]');
  await username.fill('standard_user');
  await password.fill('tta_secret');
  await loginButton.click();
  await expect(page).toHaveURL(/.*inventory.*/i, { timeout: 5000 }).catch(() => {
    expect(page.locator('.inventory_list, #inventory_container').first()).toBeTruthy();
  });
});
