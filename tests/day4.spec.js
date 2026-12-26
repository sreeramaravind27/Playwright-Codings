import {test} from '@playwright/test'

// test('title', async({page}) => {
//     await page.goto("https://www.saucedemo.com/");
//     await page.waitForTimeout(3000);
//     await page.locator("#user-name").fill("visual_user");
//     await page.locator("#password").fill("secret_sauce");
//     await page.locator("#login-button").click();

//     await page.waitForTimeout(3000);
// })

// test('class title', async({page}) => {
//     await page.goto("https://www.saucedemo.com/");
//     await page.waitForTimeout(3000);

//     await page.locator('//input[@id="user-name"]').fill("visual_user");
//     await page.locator('//input[@id="password"]').fill('secret_sauce');
//     await page.locator('//input[@id="login-button"]').click();

//     await page.waitForTimeout(3000);
// })

// test('Browser Example', async ({ browser }) => {
//     console.log(browser);
// });

// test('Browser Context', async({browser}) => {
//     const context = await browser.newContext();

//     const page1 = await context.newPage();
//     const page2 = await context.newPage();

//     await page1.goto('https://www.amazon.in/');
//     await page1.waitForTimeout(3000);
//     await page2.goto('https://www.google.com/');
//     await page2.waitForTimeout(3000); 

// })

import {test} from '@playwright/test'

test('inbuild', async({browser}) => {
  const context1 = await browser.newContext({
    recordVideo : {
      dir : 'screenrecord/'
    }
  });
  const page1 = await context1.newPage();
  await page1.goto("https://www.amazon.in/");

  const page2 = await context1.newPage();
  await page2.goto("https://www.flipkart.com/");

  const page3 = await context1.newPage();
  await page3.goto("https://www.redbus.in/");

  const context2 = await browser.newContext();
  const agaram = await context2.newPage();
  await agaram.goto("https://www.agaram.in/");
})
