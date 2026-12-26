import {test} from '@playwright/test'

test('OrangeHRM Login Page', async({page}) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/');
    //const username = await page.locator('input[name="username"]').fill('Admin');
    //await page.locator('input[name*="user"]').fill('Admin');
    //await page.locator('input[name^="us"]').fill('Admin');
    await page.locator('input[name$="name"]').fill('Admin');
    //console.log("Username Entered Successfully",username);
    const password = await page.locator('input[name="password"]').fill('admin123');
    //console.log("Password Entered Successfully",password);
    const clickbutton = await page.locator('button[type="submit"]').click();
    // console.log("Clicked the Login Button Successfully",clickbutton);

})

