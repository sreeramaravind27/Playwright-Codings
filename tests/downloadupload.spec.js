import { test } from '@playwright/test';

test('download', async({page}) => {
  await page.goto("https://demoqa.com/upload-download");

  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.locator('//a[@id="downloadButton"]').click()
  ]);

  const fileName = download.suggestedFilename();

  await download.saveAs('downloads/' + fileName);
  const checkDownload = await download.failure();
  console.log(checkDownload);
})

test('upload', async({page}) => {
  await page.goto("https://demoqa.com/upload-download");

  // single file upload
  await page.locator('//input[@id="uploadFile"]')
            .setInputFiles("C:\\Users\\HP\\Downloads\\28343143.jpg");
  
  await page.waitForTimeout(3000);

  // multiple file upload
  await page.locator('//input[@id="uploadFile"]')
            .setInputFiles(["C:/Users/HP/Downloads/wp2561288.jpg",
                            "C:\\Users\\HP\\Downloads\\wp2561288.jpg",
                            "C:/Users/HP/Downloads/wp2561288.jpg"
            ]);
})