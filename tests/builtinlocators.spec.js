import { test } from '@playwright/test';

test('title', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/');
    await page.waitForTimeout(3000);

    await page.locator('#name').fill('Sree');
    //await page.waitForTimeout(3000);
    await page.locator('#email').fill('sreeram.connect@gmail.com');
    //await page.waitForTimeout(3000);
    await page.locator('#phone').fill('9876567890');
    //await page.waitForTimeout(3000);
    await page.locator('[id="textarea"]').fill('address');
    //await page.waitForTimeout(3000);
    
    await page.locator('#male').check();
    //await page.locator('#female').check();
   // await page.waitForTimeout(3000);
    
    await page.getByRole('checkbox', {name: 'sunday'}).check();
    await page.getByLabel('Saturday').check();
    //await page.waitForTimeout(3000);

    await page.getByLabel('Country:').selectOption('germany');
    //await page.getByRole('combobox', {name:'Country:'}).selectOption({index:5});
    await page.getByLabel('Colors:').selectOption({index : 1});
    await page.locator('//select[@id="colors"]').selectOption('Blue');
     await page.waitForTimeout(3000);
    
});