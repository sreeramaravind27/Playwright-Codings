import {test} from '@playwright/test'

test('download file', async({page}) => {
    await page.goto('https://practice-automation.com/file-upload/');

    const filePath = 'C:\\Users\\HP\\Downloads\\83e05ef5bf252dc87108047ecdfc37d8-hd4.jpg';
    await page.locator('//input[@id="file-upload"]')
    .setInputFiles(filePath);

    await page.waitForTimeout(5000);
})
