import { test, expect } from '@playwright/test';
test('Day 1 practice test', async({page})=>{
await page.goto("https://playwright.dev")
await expect(page).toHaveTitle(/Playwright/);
await page.getByRole('link', { name: 'Get started' }).click();
await expect(page).toHaveURL(/intro/)



await page.getByLabel('Email').fill('test@test.com')
}
);

//DAY 4 practice
test('day4 practice',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/');
    const table = page.locator('table[name="BookTable"]');
    const columns = await table.locator('th').count();
    console.log('Columns:', columns);
   const rows = await table.locator('tr:has(td)').count();
    console.log('Rows:', rows);
}

)



test('Print Table Content', async ({ page }) => {

  await page.goto('https://testautomationpractice.blogspot.com/');

  const rows = page.locator('table[name="BookTable"] tr:has(td)');

  const rowCount = await rows.count();

  for (let i = 0; i < rowCount; i++) {

    const cells = rows.nth(i).locator('td');
    const cellCount = await cells.count();

    for (let j = 0; j < cellCount; j++) {
      const value = await cells.nth(j).textContent();
      process.stdout.write(value + ' | ');
    }

    console.log();
  }

});

test('findSmartphone row',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/');
    const rows = page.locator('#productTable tbody tr td');
    
const rowCount = await rows.count();

for (let i = 0; i < rowCount; i++) {

  const rowText = await rows.nth(i).textContent();

  if (rowText?.includes('Smartphone')) {
    console.log('Found Row:');
    console.log(rowText);
    break;
  }
}})


test('Create array from Product Name column', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/');

    const rows = page.locator('#productTable tbody tr');

    const products: string[] = [];

    const rowCount = await rows.count();

    for (let i = 0; i < rowCount; i++) {

        const cells = rows.nth(i).locator('td');

        const productName = await cells.nth(1).textContent();

        products.push(productName!.trim());
    }

    console.log('Total Records:', products.length);

    console.log('All Values:');
    console.log(products)

    //products.forEach(product => console.log(product));

});

test("day6 practice", async({page})=>{
const frame = page.frameLocator('#frame1');

await frame.getByRole('button', { name: 'Submit' }).click();

}
)


//This is used for waiting for API response, used for synchronisation

// await page.waitForResponse(
//  response =>
//  response.url()
//    .includes('/report')
//  &&
//  response.status() === 200
// );


//Waiting for download 
//const downloadPromise =
//  page.waitForEvent(
//   'download'
// );

// await page.click(
//  '#download'
// );

// const download =
//  await downloadPromise;



//Waiting for PopUps

// const popupPromise =
//  page.waitForEvent(
//   'popup'
// );

// await page.click(
//  '#login'
// );

// const popup =
//  await popupPromise;





//Day 8 hooks, fixture isolation

//EX 1. Create before each hook

// test.beforeEach(
//  async ({ page }) => {

//    await page.goto(
//     'https://example.com'
//    );

//  });

test.beforeAll(async()=>{
  console.log("suite started")
}

)

test.afterAll(async()=>{
  console.log("suite finished")
}
)


test.beforeEach( async ({page})=>{
await page.goto('https://playwright.dev')

}

)
test.afterEach(async({page})=>{
  console.log('test is complete')
}

)

test('Day 8 practice test', async({page})=>{

await expect(page).toHaveTitle(/Playwright/);
await page.getByRole('link', { name: 'Get started' }).click();
await expect(page).toHaveURL(/intro/)})


test('Day 8 practice test 2', async({page})=>{

await expect(page).toHaveTitle(/Playwright/);
})
