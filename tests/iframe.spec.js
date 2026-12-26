import {test} from '@playwright/test'

test('iframe', async({page}) => {
  await page.goto("https://www.tutorialspoint.com/selenium/practice/frames.php");
  await page.frameLocator('//iframe[@src="new-tab-sample.php" and @height="150px"]')
            .locator('//a[@class="external-link"]')
            .click();
  await page.waitForTimeout(3000);
})

test('nested iframe', async({page}) => {
  await page.goto("https://app.thetestingacademy.com/playwright/frames/nested-iframes");
  await page.frameLocator('//iframe[@id="pact1"]')
            .frameLocator('//iframe[@id="pact2"]')
            .frameLocator('//iframe[@id="pact3"]')
            .locator('//input[@id="glaf"]')
            .fill('Playwright Class');
  await page.waitForTimeout(3000);
})

test('frame2', async({page}) => {
  await page.goto("https://www.hyrtutorials.com/p/frames-practice.html");

  const frame1 = page.frameLocator('//iframe[@id="frm2"]')
  await frame1.locator('//input[@id="firstName"]').fill("Suriya");

  await frame1.locator('//input[@id="lastName"]').fill("agaram");

  await page.waitForTimeout(3000);
})