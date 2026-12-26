import {test} from '@playwright/test'

    async function highestRating(page){
        const allProductsRating = page.locator('//div[@class="a-section a-spacing-none a-spacing-top-micro"]//span[@class="a-size-small a-color-base"]');
        const allPriceList = await allProductsRating.allInnerTexts(); // Getting all the visible test (i.e) 4.8 -> will be "4.8"
        //console.log('All Products Rating List:',allPriceList )
        const allratingNumbers = allPriceList.map(price => Number(price)); //change string to number (i.e) "4.8" to 4.8
        //console.log('All Rating Numbers:',allratingNumbers )

        const highestRating = Math.max(...allratingNumbers);
        
        const prodName = await getProductName(page, highestRating)
        console.log('Highest Rating:', highestRating);
        console.log('Product Name:',prodName);
    }
    async function getProductName(page, highestRatingProd) {
    const productName = page.locator(`//div[@data-component-type="s-search-result"][.//span[@class="a-size-small a-color-base" and text()="${highestRatingProd}"]]//h2//span`).allInnerTexts();
    return productName;
    }

    test('amazon page', async({page}) => {
    await page.goto('https://www.amazon.in/');
    
    
    await page.locator('//input[@id="twotabsearchtextbox"]').fill('iphone 18 pro');
    await page.locator('//input[@id="nav-search-submit-button"]').click();
    await page.waitForTimeout(3000);

    await highestRating(page);

})