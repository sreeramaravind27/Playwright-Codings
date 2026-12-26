import { test } from '@playwright/test';

test('Myntra Product Price Analysis', async ({ page }) => {

    await page.goto('https://www.myntra.com/boy-tshirts');
    await page.locator("//li[contains(@class,'product-base')]");
    const products = await page.locator("//li[contains(@class,'product-base')]");
    const totalProducts = await products.count();
    console.log("Total Products:", totalProducts); // total number of products: 50

    const prices = await page.locator('//li[@class="product-base"]//div[@class="product-price"][not(../span[@class="product-discountedPrice"])]')
    .evaluateAll(elements =>
        elements.slice(0, 50).map(element =>
            Number(element.textContent.match(/\d+/)[0])
        )
    );
    console.log("All 50 Product Prices:", prices);  // All 50 Product Prices

   });

   // async function findMinimumPrice() {

   //      const priceElements = await page.locator('//li[@class="product-base"]//span[@class="product-discountedPrice"] | (//li[@class="product-base"]//div[@class="product-price"]')
   //  .evaluateAll(elements =>
   //      elements.slice(0, 50).map(element =>
   //          Number(element.textContent.match(/\d+/)[0]) // Separate function to find minimum-price product name
   //      )
   // });