//rahulshettyacademy cart page

const {test,expect}=require('@playwright/test')
test("CartPage Playwright",async ({browser,page})=>
    {

        await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/")
        await console.log(await page.title())
        await page.locator(".search-keyword").fill("")//it clears the the text
        await page.locator(".search-keyword").fill("tom")//enter tom in the search box
        //get the text of tomoto
        //var vegName= await page.locator("h4.product-name").first().textContent()
            var vegName=  await  page.locator("h4.product-name").allTextContents()//it gets array of all
            //elements and their text 
                
               console.log(vegName)
            //   for 
               // if(await vegName.includes("Tomato"))
                //     {
                //         await   page.locator(".product-action button").click()
                //     }
            
       var veggie= vegName.split('-')[0]
      console.log(veggie)

})
