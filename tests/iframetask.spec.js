import {test} from '@playwright/test'

test('iframe', async({page}) => {
    await page.goto('https://www.hyrtutorials.com/p/frames-practice.html');
    await page.waitForTimeout(3000);

    // const frame3 = page.frameLocator('//iframe[@id="frm3"]'); 
    // const frame2 = frame3.frameLocator('//iframe[@id="frm2"]');
    
    // await frame2.locator('//input[@id="firstName"]').fill('Sreeram');
    
    // await frame2.locator('//input[@id="lastName"]').fill('P');    
              
    // await frame2.locator('//input[@id="malerb"]').check();

    // await frame2.locator('//input[@id="chinesechbx"]').check();

    // await page.frameLocator('//iframe[@id="frm2"]')
    //            .locator('//select[@id="selectnav2"]').selectOption('Contact');
    
    const tutorials = await page.locator('//a[text()="Tutorials"]');
    const option = await page.locator('//a[text()="Java"]');

    await tutorials.hover();
    await option.click();
    
    await page.waitForTimeout(6000);

}); 