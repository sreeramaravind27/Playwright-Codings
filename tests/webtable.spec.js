import { test } from '@playwright/test'

test('web table', async({page}) => {
  await page.goto("https://demoqa.com/webtables");
  const table = page.locator('.table-striped tbody tr:nth-child(1)');
//   const table2 = page.locator('.table-striped tbody tr:nth-child(2)');
//   console.log(table2)
  
  // inner text
  const innerTexts = await table.innerText();
  console.log(innerTexts);

  //allInnerTexts
  const allInnertexts = await table.allInnerTexts();
  console.log(allInnertexts);

  //textcontent
  const textContents = await table.textContent();
  console.log(textContents);

  //allTextContent
  const allTextContent = await table.allTextContents();
  console.log(allTextContent);

  //totalrows
  const tableCountRow = await page.locator('.table-striped tbody tr').count();
  console.log(tableCountRow)

  //totalcolumn
  const tableCountColumn = await page.locator('.table-striped thead th').count();
  console.log(tableCountColumn)

  //



})