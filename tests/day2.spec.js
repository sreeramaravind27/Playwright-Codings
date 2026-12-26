// import {test} from '@playwright/test'

// test('locator', async({page}) => {
//   await page.goto("https://www.saucedemo.com/");
//   await page.locator('#user-name').fill('error_user');
//   await page.locator('#password').fill('secret_sauce');
//   await page.locator('[data-test$="n"]').click();
//   await page.waitForTimeout(3000);
  
// })

// ----------------------------- ID ------------------------------------
// import {test} from '@playwright/test'

// test('locator', async({page}) => {
//   await page.goto("https://www.saucedemo.com/");
//   await page.waitForTimeout(3000);
//   await page.locator("#user-name").fill("problem_user");
//   await page.locator("#password").fill("secret_sauce");
//   await page.waitForTimeout(3000);
//   await page.locator("#login-button").click();
//   await page.waitForTimeout(3000);
// })

// ----------------------------- Class ------------------------------------
// mostly use id to fetch the element
// import {test} from '@playwright/test'

// test('locator', async({page}) => {
//     await page.goto("https://www.saucedemo.com/");
//     await page.locator('.input_error form_input').fill('visual_user');
//     await page.locator('.input_error form_input').fill('visual_user');
//     await page.locator('.submit-button btn_action').click();
//     await page.waitForTimeout(3000);
// })

//----------------------------------------------------------------------------
import {test} from '@playwright/test'

test('locator', async({page}) => {
  await page.goto("https://www.saucedemo.com/");
  await page.waitForTimeout(3000);
//   await page.locator("#user-name").fill("problem_user");
   await page.locator('input[id="user-name"]').fill('performance_glitch_user');
//   await page.locator('[data-test*="username"]').fill('performance_glitch_user'); // * using this we can fetch contained word
// await page.locator('[name^="user-n"]').fill('error_user'); // use to fetch the name by starting words "^"
await page.locator('[data-test$="name"]').fill('error_user');

  await page.locator("#password").fill("secret_sauce");
  await page.waitForTimeout(3000);
  await page.locator("#login-button").click();
  await page.waitForTimeout(3000);
  
})

page.on