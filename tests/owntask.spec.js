import {expect, test} from '@playwright/test'

test('Practice Test Automation', async({page}) => {
    await page.goto('https://practicetestautomation.com/practice-test-login/')
    await page.waitForTimeout(3000)

    await page.locator('//input[@id="username"]').fill('student');
    await page.locator('//input[@id="password"]').fill('Password123');
    await page.getByRole('button',{name:'Submit'}).click();
    await expect(page.locator('//h1[@class="post-title"]')).toHaveText('Logged In Successfully');
    await expect(page).toHaveURL('https://practicetestautomation.com/logged-in-successfully/')


})

test('Practice Test Automation 2', async({page}) => {
    await page.goto('https://practicetestautomation.com/practice-test-login/');
    await page.locator('//input[@id="username"]').fill('student');
    await page.locator('//input[@id="password"]').fill('Password123');
    await page.getByRole('button', {name: 'Submit'}).click();

    await expect(page).toHaveURL(/practicetestautomation.com\/logged-in-successfully/);
    await expect(page.locator("//strong[text()='Congratulations student. You successfully logged in!']")).toContainText('Congratulations student. You successfully logged in!');
    await expect(page.locator('//a[text()="Log out"]')).toBeVisible();
})

test('Practice Test Automation 3', async({page}) => {
    await page.goto('https://practicetestautomation.com/practice-test-login/');
    await page.locator('//input[@id="username"]').fill('studentt');
    await page.locator('//input[@id="password"]').fill('Password123');
    await page.getByRole('button', {name: 'Submit'}).click();

    await expect(page.locator('//div[@id="error"]')).toBeVisible();
    await expect(page.locator('//div[@id="error"]')).toHaveText('Your username is invalid!')

})

test('Practice Test Automation 4', async({page}) => {
    await page.goto('https://practicetestautomation.com/practice-test-login/');
    await page.locator('//input[@id="username"]').fill('student');
    await page.locator('//input[@id="password"]').fill('Password1234');
    await page.getByRole('button',{name: 'Submit'}).click();

    await expect(page.locator("//div[text()='Your password is invalid!']")).toBeVisible();
    await expect(page.locator("//div[text()='Your password is invalid!']")).toHaveText('Your password is invalid!');

})

test('Practice Test Automation 5', async({page}) => {
    await page.goto('https://practicetestautomation.com/practice-test-login/');
    await expect(page).toHaveTitle('Test Login | Practice Test Automation');
    await expect(page.locator('//input[@id="username"]')).toBeVisible();
    await expect(page.locator('//input[@id="password"]')).toBeVisible();
    await expect(page.getByRole('button', {name: 'Submit'})).toBeEnabled();
    await expect(page.locator("//h2[text()='Test login']")).toHaveText('Test login');

    await page.waitForTimeout(5000)
})

test('Radio Button', async({page}) => {
    await page.goto('https://demoqa.com/radio-button');
    await expect(page.locator('//div[@class="mb-3"]')).toHaveText('Do you like the site?');
    await expect(page.getByRole('radio',{name: 'Yes'})).toBeVisible();
     await expect(page.getByRole('radio',{name: 'Yes'})).toBeEnabled();
    await page.getByRole('radio',{name: 'Yes'}).click();
    await expect(page.locator('#yesRadio')).toBeChecked();
    await expect(page.locator('//p[@class="mt-3"]')).toHaveText('Yes');

})
