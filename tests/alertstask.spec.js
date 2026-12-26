import {test} from '@playwright/test'

//----------- Normal Alerts  ---------------------- 
test('popup', async({page}) => {
    await page.goto('https://demoqa.com/alerts');
    await page.waitForTimeout(3000);  //

    page.on('dialog', async dialog => {
    await page.waitForTimeout(3000);
    await dialog.accept();

    const type = await dialog.type();
    console.log('Type:', type)

    const message = await dialog.message();
    console.log('Message:', message)
    })

    await page.locator('//button[@id="alertButton"]').click();
})

test('popup after 5 secs',  async({page}) => {
    await page.goto('https://demoqa.com/alerts');
    await page.waitForTimeout(3000);

    page.on('dailog', async dialog => {
        await page.waitForTimeout(10000);
        await dialog.accept();

    const type = await dialog.type();
    console.log('Type:', type);

    const message = await dialog.message();
    console.log('Message', message);
    })

    await page.locator('//button[@id="timerAlertButton"]').click();
    await page.waitForTimeout(10000);
})

//---------- Confirm Alert ---------------------
test('confirm alert', async({page}) => {
    await page.goto('https://demoqa.com/alerts');
    await page.waitForTimeout(3000);  

    page.on('dialog', async dialog => {
    await page.waitForTimeout(3000);
    await dialog.dismiss();

    const type = await dialog.type();
    console.log('Type:', type)

    const message = await dialog.message();
    console.log('Message:', message)
    })

    await page.locator('//button[@id="confirmButton"]').click();
    
})

//------------ Prompt Alert ----------------------
test('Prompt Alert', async({page}) => {
   await page.goto('https://demoqa.com/alerts');
    await page.waitForTimeout(3000); 

     page.on('dialog', async dialog => {
    await page.waitForTimeout(3000);
    await dialog.accept('Aravind');

    const type = await dialog.type();
    console.log('Type:', type)

    const message = await dialog.message();
    console.log('Message:', message)
    })

    await page.locator('//button[@id="promtButton"]').click();
    await page.waitForTimeout(3000);
})


//