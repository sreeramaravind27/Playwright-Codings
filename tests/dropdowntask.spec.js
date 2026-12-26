import { test } from '@playwright/test'

test('Select Drop Down', async({page}) => {
    await page.goto('https://demoqa.com/select-menu');
    await page.waitForTimeout(3000);

    // select by id (value = id)
    await page.locator('//select[@id="oldSelectMenu"]').selectOption('2'); 
    
    //select by label
    await page.locator('//select[@id="oldSelectMenu"]').selectOption({label : 'Black'}); 

    //select by index
    await page.locator('//select[@id="oldSelectMenu"]').selectOption({index : 4}); 

    //select by value
    await page.locator('//select[@id="oldSelectMenu"]').selectOption({value : "6"}) 
    
    await page.waitForTimeout(3000);

    //Multiple select in select tag

    await page.locator('//select[@id="oldSelectMenu"]').selectOption(['2', '3', '4']); //id

    await page.locator('//select[@id="oldSelectMenu"]').selectOption([
        {label: 'Black'},
        {label: 'Blue'},
        {label: 'white'}

    ]) // label

    await page.locator('//select[@id="oldSelectMenu"]').selectOption([
        {index : 0},
        {index : 1},
        {index : 2}

    ]) // index
})


test('General Drop Down', async({page}) => {
        await page.goto('https://demoqa.com/select-menu');
        await page.locator('//input[@id="react-select-2-input"]').click();
        await page.getByText('Group 2, option 2').click();
        await page.waitForTimeout(3000);

    })

test('Mouse Option', async({page}) => {
    await page.goto('https://demoqa.com/buttons');
    //await page.locator('//button[@id="Y5Ncz"]').click({button: 'left'}); // left-click

    await page.locator('//button[@id="rightClickBtn"]').click({button : 'right'});
    
    await page.locator('//button[@id="doubleClickBtn"]').dblclick();

    await page.waitForTimeout(3000);

})

test('Scroll Page', async({page}) => {
    await page.goto('https://demoqa.com/dragabble');
//    await page.waitForTimeout(3000);
//    await page.mouse.wheel(0, 500); // scroll down using mouse wheel
//    await page.waitForTimeout(3000);
//    await page.mouse.wheel(0, -500); //scroll up using mouse wheel
//    await page.waitForTimeout(3000);

   await page.evaluate(() => {
    window.scrollBy(0,500)
   })
   await page.waitForTimeout(3000);

})

test('drag and drop', async({page}) => {
  await page.goto('https://demoqa.com/dragabble');
  await page.locator('//button[@id="draggableExample-tab-axisRestriction"]').click();
  let from = page.locator('//div[@id="restrictedX"]');
  let to = page.locator('//div[@id="restrictedY"]');
  await from.dragTo(to);
  await page.waitForTimeout(3000);
})



