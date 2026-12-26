import { test } from '@playwright/test';

test('select drop down', async({page}) => {
  await page.goto("https://demoqa.com/select-menu");
  await page.waitForTimeout(3000);

  // type 1 - Select by value
  await page.locator('//select[@id="oldSelectMenu"]').selectOption('4');
  await page.waitForTimeout(3000);

  // type 2 - Select by Text
  await page.locator('//select[@id="oldSelectMenu"]').selectOption({label : 'Indigo'});
  await page.waitForTimeout(3000);

  // type 3 - Select by index
  await page.locator('//select[@id="oldSelectMenu"]').selectOption({index : 0});
  await page.waitForTimeout(3000);

  // Multiple Option by using select tag
  await page.locator('//select[@id="oldSelectMenu"]').selectOption([{label : 'Indigo'}, {index : 3}, '4']);
})

test('general drop down', async({page}) => {
  await page.goto("https://demoqa.com/select-menu");

  await page.locator('//input[@id="react-select-2-input"]').click();
  await page.waitForTimeout(3000);
  await page.getByText('Group 2, option 2').click();
  await page.waitForTimeout(3000);
})
import { test } from '@playwright/test'

test('mouse action', async({page}) => {
  await page.goto("https://demoqa.com/buttons");

  // left click:
  // await page.locator('//button[@id="FAZ1P"]').click();

  // right click:
  await page.locator('//button[@id="rightClickBtn"]').click({button : 'right'});
  await page.waitForTimeout(3000);

  // double click:
  await page.locator('//button[@id="doubleClickBtn"]').dblclick();
  await page.waitForTimeout(3000);
})

test('drag and drop', async({page}) => {
  await page.goto('https://demoqa.com/dragabble');
  await page.locator('//button[@id="draggableExample-tab-axisRestriction"]').click();
  let from = page.locator('//div[@id="restrictedX"]');
  let to = page.locator('//div[@id="restrictedY"]');
  await from.dragTo(to);
})

test('scroll', async({page}) => {
  await page.goto("https://demoqa.com/dragabble");
  await page.waitForTimeout(3000);
  await page.mouse.wheel(0, 500);
  await page.waitForTimeout(3000);
})