import {test,expect} from "@playwright/test";

//Syntax of test
// test("title",()=>{

//     step1
//     step2
//     step3
// }
// )

//fixture - global variable - ex. page, browser etc

test("Verify page title",async ({page})=>{
await page.goto("https://sauce-demo.myshopify.com/");
let title:string=await page.title();
console.log(title);
await expect(page).toHaveTitle("Sauce Demo");
})
