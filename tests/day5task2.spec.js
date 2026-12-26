import {test} from '@playwright/test'

test('login page', async({page}) => {
    await page.goto("https://www.saucedemo.com/")
    await page.waitForTimeout(3000);
    await page.locator('input[id="user-name"]').fill('standard_user');
    await page.locator('input[id="password"]').fill('secret_sauce');
    await page.locator('input[class="submit-button btn_action"]').click();
    await page.waitForTimeout(3000);
    
    
})