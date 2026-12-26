import { test, expect } from '@playwright/test'

test('assertion', async({page}) => {
  await page.goto("https://www.saucedemo.com/");
  await expect(page.locator('//input[@id="login-button"]')).toBeVisible();
  await expect(page.locator('//input[@id="login-button"]')).toBeHidden();
  await page.waitForTimeout(3000);

})