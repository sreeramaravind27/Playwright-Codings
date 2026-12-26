
import {test} from '@playwright/test'

test('amazon', async({browser}) => {
  const context1 = await browser.newContext();
  const amazon= await context1.newPage();
  await amazon.goto("https://www.amazon.in/");

  const newPage = context1.waitForEvent('page');

  await amazon.locator('//input[@id="twotabsearchtextbox"]').fill('Iphone 18 pro max');
  await amazon.locator('//input[@id="nav-search-submit-button"]').click();
  await amazon.locator("//span[text()='iPhone 18 Pro Max (256 GB) - Glacier']").click();

  const subPage = await newPage;
  await subPage.waitForLoadState();
  await subPage.locator('//input[@aria-labelledby="color_name_1-announce" and @aria-posinset="5"]').click();
  await subPage.locator('//input[@aria-posinset="2" and @aria-setsize="4"]').click();
  await subPage.locator('//input[@id="buy-now-button"]').click();

  await subPage.waitForTimeout(3000);

  await amazon.bringToFront();
   await amazon.waitForTimeout(3000);

  await subPage.bringToFront();
  await subPage.waitForTimeout(3000);
})

