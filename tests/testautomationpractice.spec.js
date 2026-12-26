import {test} from '@playwright/test'

// test('testautomationpractice', async({page}) => {
//     await page.goto('https://testautomationpractice.blogspot.com/');
//     // await page.waitForTimeout(3000);
    
//     await page.locator('//input[@id="name"]').fill('Sreeram');
//     await page.locator('//input[@id="email"]').fill('Sree@123')
//     await page.locator('//input[@id="phone"]').fill('9878987678');
//     await page.locator('//textarea[@id="textarea"]').fill('Address');

//     //await page.getByLabel('Male').check();
//     await page.locator('//input[@id="male"]').check();
    
//     await page.getByRole('checkbox', {name:'Monday'}).check();
//     await page.getByRole('checkbox', {name:'Tuesday'}).check();
//     await page.getByRole('checkbox', {name:'Thursday'}).check();
//     await page.getByRole('checkbox', {name:'Friday'}).check();
//     await page.getByLabel('Saturday').check();

//     await page.locator('//select[@id="country"]').selectOption('Japan');
//     //await page.getByLabel('Country:').selectOption('China');
    
//     await page.locator('//select[@id="colors"]').selectOption('Green');

//     await page.locator('//select[@id="animals"]').selectOption('Elephant');

//     await page.locator('//input[@id="datepicker"]').fill('12/17/2026');

    


//     test('datepicker', async({page}) => {
//     await page.goto('https://testautomationpractice.blogspot.com/');

//     const month = "January";
//     const year = "2027";
//     const date = "27";

//     await page.locator('//input[@id="datepicker"]').click();
//     //year and month selection using while loop
//     while(true)
//     {   
//         const currentyear = await page.locator('//span[@class="ui-datepicker-year"]').textContent();
//         const currentmonth = await page.locator('//span[@class="ui-datepicker-month"]').textContent();
//         if(currentyear == year && currentmonth == month) //equal break it
//         {
//             break;
//         }
//         await page.locator('//span[@class="ui-icon ui-icon-circle-triangle-e"]').click(); // not equal, click next
//     }
//     const dates = await page.$$('//a[@class="ui-state-default"]')

//     //DAte selection using for loop
    
//     for(const dt of dates)
//     {
//         if(await dt.textContent() == date)
//         {
//             await dt.click();
//             break;
//         }

//     }
//     await page.waitForTimeout(6000);
// })

test('datepicker2', async({page}) => {
    await page.goto('https://testautomationpractice.blogspot.com/');

    const month = "April";
    const year = "2025;"
    const date = "25";

    await page.locator('//input[@id="txtDate"]').click();

    await page.locator('//select[@class="ui-datepicker-month"]').selectOption();
    //await page.locator('//select[@class="ui-datepicker-year"]').selectOption({label:year});
    
    await page.waitForTimeout(6000);
    
   
})