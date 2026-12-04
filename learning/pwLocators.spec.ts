// Built in Playwright locators
// page.getByRole() to locate by explicit and implicit accessibility attributes.
// page.getByText() to locate by text content.
// page.getByLabel() to locate a form control by associated label's text.
// page.getByPlaceholder() to locate an input by placeholder.
// page.getByAltText() to locate an element, usually image, by its text alternative.
// page.getByTitle() to locate an element by its title attribute.
// page.getByTestId() to locate an element based on its data-testid attribute (other attributes can be configured).
import {test, expect,Locator} from "@playwright/test"

test("Verify playwright locators", async({page})=>{

await page.goto("https://demo.nopcommerce.com/");

//1. page.getByAltText() to locate an element, usually image, by its text alternative.

const logo:Locator= await page.getByAltText("nopCommerce demo store")
await expect(logo).toBeVisible();

// 2. page.getByText() to locate by text content.
// Matching by text always normalizes whitespace, even with exact match. 
// For example, it turns multiple spaces into one, turns line breaks into spaces 
// and ignores leading and trailing whitespace.

// const subtext:Locator= await page.getByText("Welcome to our store") ;
// await expect(subtext).toBeVisible;

await expect(page.getByText("Welcome to our store")).toBeVisible();

//3 page.getByRole()  to locate by explicit and implicit accessibility attributes. **MOST IMPORTANT**
//Role locators include buttons, checkboxes, headings, links, lists, tables, and 
// many more and follow W3C specifications for ARIA role, ARIA attributes and accessible name. 
// Note that many html elements like <button> have an implicitly defined role that
//  is recognized by the role locator.


await expect(page.getByRole('textbox',{name:'Search store'})).toBeVisible();
await page.getByRole('link',{name:'Register'}).click();
await expect(page.getByRole('heading',{name:'Register'})).toBeVisible();


//4. page.getByLabel() to locate a form control by associated label's text.
//Use this locator when locating form fields.


await page.getByLabel('First name:').click();
await page.getByLabel('First name:').fill('Ayo');



//5. page.getByPlaceholder() to locate an input by placeholder 
//Use this locator when locating form elements that do not have labels but do have placeholder texts.


}

)