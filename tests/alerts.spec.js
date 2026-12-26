import {test} from '@playwright/test'

//-------------- Normal Alert ----------------------------------
test('popup', async({page}) => {
  await page.goto("https://demoqa.com/alerts");
  await page.waitForTimeout(3000);
  
   page.on('dialog', async dialog => {
   await page.waitForTimeout(3000);
   await dialog.accept();

   const type = await dialog.type();
   console.log("Alert Type:", type);

   const messsage =  await dialog.message();
   console.log("Alert Message:", messsage);
   })

   await page.locator("#alertButton").click();
})

//-------------- Confirm Alert ----------------------------------
test('confirm alert', async({page}) => {
   await page.goto("https://demoqa.com/alerts");
   await page.waitForTimeout(3000);

   page.on('dialog', async dialog => {
      await dialog.accept();

      const type = await dialog.type();
      console.log("Alert Type:", type);
      const message = await dialog.message();
      console.log("Alert Message:", message);
   }) 
   await page.locator('[id="confirmButton"]').click();

})