import {test} from '@playwright/test'

test('keyboard action', async({page}) => {
    await page.goto('https://www.amazon.in/');
    await page.waitForTimeout(3000);

    // await page.locator('//input[@id="twotabsearchtextbox"]').type('IPhone 18 Pro Max');
    // await page.waitForTimeout(3000);
    //await page.locator('//input[@id="twotabsearchtextbox"]').type('IPhone 17 Pro Max');
    //await page.locator('//input[@id="twotabsearchtextbox"]').type('IPhone 18 Pro Max');

    //await page.locator('//input[@id="twotabsearchtextbox"]').press('Backspace');
    // await page.locator('locator-value').press('Enter');
    // await page.locator('locator-value').press('ArrowUp');
    // await page.locator('locator-value').press('ArrowDown');
    // await page.locator('locator-value').press('ArrowLeft');
    // await page.locator('locator-value').press('ArrowRight');
    
    // await page.locator('//input[@id="twotabsearchtextbox"]').press('Control+A');
    // await page.waitForTimeout(3000);
    // await page.locator('//input[@id="twotabsearchtextbox"]').press('Control+X');
    // await page.waitForTimeout(3000);
    // await page.locator('//input[@id="twotabsearchtextbox"]').press('Control+V');
    // await page.waitForTimeout(3000);
    // await page.locator('//input[@id="twotabsearchtextbox"]').press('Control+C');
    // await page.waitForTimeout(3000);
    // await page.locator('//input[@id="twotabsearchtextbox"]').press('Backspace');
    // await page.waitForTimeout(3000);
    // await page.locator('//input[@id="twotabsearchtextbox"]').press('Enter');
    // await page.waitForTimeout(3000);

    
    // await page.locator('//div[@aria-label="iphone 17 pro max cover"]').press('ArrowDown');
    // await page.waitForTimeout(3000);
    // await page.locator('//div[@aria-label="iphone 17 pro max 256+gb"]').press('ArrowUp');
    // await page.waitForTimeout(3000);
    
    // await page.locator('//input[@id="twotabsearchtextbox"]').press('ArrowRight');
    // await page.waitForTimeout(3000);
    // await page.locator('//input[@id="twotabsearchtextbox"]').press('ArrowLeft');
    // await page.waitForTimeout(3000);

    await page.keyboard.down('Shift');
    await page.keyboard.press('A');
    await page.keyboard.up('Shift');
    await page.waitForTimeout(3000);

})