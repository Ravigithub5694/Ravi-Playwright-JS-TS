const {test, expect}=require('@playwright/test');

test('Browser Context Playwright test',async ({browser})=>
{
    //write your playwrite code
    //JavaScript is Asynchrnoous
    //to create a new browser isntance use context
   const context= await browser.newContext();
    const page=await context.newPage();
   await  page.goto("https://www.google.com/");
   //to get the title of the google page
   await console.log(await page.title());
   //to assert of the title is Google or not
   await expect(page).toHaveTitle("Google");

});
test('Page Playwrigt test',async ({page})=>
{
   await page.goto("https://www.naukri.com/mnjuser/homepage");
   await console.log(await page.title() );
   //await expect(page).toHaveTitle("Mynaukari");
});