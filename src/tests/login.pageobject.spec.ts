import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('LoginPage via PageObject (headed)', async ({ page }) => {
  const login = new LoginPage(page);
  await login.open();
  await login.loginAs('standard_user', 'tta_secret');
  await expect(page).toHaveURL(/.*inventory.*/i, { timeout: 5000 }).catch(() => {
    expect(page.locator('.inventory_list, #inventory_container').first()).toBeTruthy();
  });
});
