import { test, expect, Locator } from "@playwright/test";

test('Text Input Actions', async ({ page }) => {

  await page.goto("https://testautomationpractice.blogspot.com/");

  const textBox: Locator = page.locator('#name');

  await expect(textBox).toBeVisible();
  await expect(textBox).toBeEnabled();

  const maxLength: string | null = await textBox.getAttribute("maxlength"); 
  // Returns value of maxlength attribute of the element

  expect(maxLength).toBe('15');

  await textBox.fill("butch cassidy");


  //To find innertext- textBox.textContent()

  //To find entered value
  console.log("entered value is: ", await textBox.inputValue());

});





test('Radio Buttons', async ({ page }) => {

  await page.goto("https://testautomationpractice.blogspot.com/");

  const checkboxes = await page.locator('.form-group input[type="checkbox"]').all();

for (const checkbox of checkboxes) {
  await checkbox.check();
  await expect(checkbox).toBeChecked();
}
});





test('dropdown_mastery_test_002', async ({ page }) => {

  await page.goto('https://demoqa.com/select-menu');

  // Static dropdown
  await page.selectOption('#oldSelectMenu', '2');
  await expect(page.locator('#oldSelectMenu')).toHaveValue('2');

  // Multi-select dropdown
  await page.selectOption('#cars', ['volvo', 'saab']);
  
  // Dynamic dropdown (Select Option)
  await page.locator('#react-select-2-input').click();
  await page.getByText('Group 1, option 1').click();

});


test('web tables',async({page})=>{
  await page.goto('https://demoqa.com/webtables');
  const rows = page.locator('table tbody tr');
  const rowCount = await rows.count();
  console.log(rowCount);
  for (let i = 0; i < rowCount; i++) {
  const row = rows.nth(i);
  console.log(row);
  }
 

const rowss = await page.locator('.rt-tbody .rt-tr-group').all(); 
for (const row of rowss) { const texts = await row.locator('.rt-td').allInnerTexts(); 
  console.log(texts.join(' | ')); }

})