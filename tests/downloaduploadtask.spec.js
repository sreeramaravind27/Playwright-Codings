import { test } from '@playwright/test'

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
   await page.goto('https://demoqa.com/upload-download');
   
   await page.locator('//input[@id="uploadFile"]')
   .setInputFiles('C:\\Users\\HP\\Downloads\\3840x2160-Images-Free-Download.jpg')

   await page.waitForTimeout(5000)

   await page.locator('//input[@id="uploadFile"]')
            .setInputFiles(["C:\\Users\\HP\\Downloads\\3840x2160-Images-Free-Download.jpg",
                            "C:\\Users\\HP\\Downloads\\shutterstock_544258636-1.avif",
                            "C:\\Users\\HP\\Downloads\\83e05ef5bf252dc87108047ecdfc37d8-hd4.jpg"
            ]);


})