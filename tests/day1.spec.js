// import {test} from '@playwright/test'

// test('title', async({page}) => {
//   await page.goto("https://www.amazon.in/");
// })

import {test} from '@playwright/test'

test('Open Page', async({page}) => {
  await page.goto("https://www.amazon.in/");
  await page.waitForTimeout(3000); // wait for 3000milliseconds (1sec = 1000ms )
  await page.goto("https://www.redbus.in/");
  await page.waitForTimeout(3000);
  await page.goto("https://www.agaram.in/");
  await page.waitForTimeout(3000);
  await page.goBack(); // Agaram page to Redbus Page
  await page.goBack(); // Redbus Page to Flipkart Page
  // await page.goBack();  // Flipkart Page to Blank page
  //await page.waitForTimeout(5000);
  await page.goForward();

})
