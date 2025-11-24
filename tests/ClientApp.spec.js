const {test,expect}=require("@playwright/test")
const { count } = require("console")
// test("Client App Rahulacademy",async ({browser,page})=>
// {

//     const usernmae=page.locator("#userEmail")
//     const password=page.locator("#userPassword")
//     const submit=page.locator("#login")
//     await page.goto("https://rahulshettyacademy.com/client/")
//     await usernmaesername.fill("cravi.ravikumar1@gmail.com")
//     await password.fill("Ravi@5694")
//     await submit.click()

//    await page.waitForLoadState("networkidle")// if this step is not working we can use below
//    await page.locator(".card-body h5 b").first().waitFor()
//     //alltextcontents won't wait for loaing need to put synchronization
//     //this test contents is an api call so wait for all api calls are done(service based arcitecture)
//    const titles= await page.locator(".card-body h5 b").allTextContents()
//    console.log(titles)
   
// })
test("ClientAPP checkout Validation",async ({browser,page})=>
    {
    
      
        const productName="ZARA COAT 3"
        const email="cravi.ravikumar1@gmail.com"
        const usernmae=page.locator("#userEmail")
        const password=page.locator("#userPassword")
        const submit=page.locator("#login")
        const items=page.locator(".card-body")
        const cart=page.locator("[routerlink='/dashboard/cart']")
      //  const cartSection=page.locator(".cartSection h3")
        await page.goto("https://rahulshettyacademy.com/client/")
        await usernmae.fill(email)
        await password.fill("Ravi@5694")
        await submit.click()
      //  await page.locator(".card-body b").first().waitFor()  //or
        await page.waitForLoadState("networkidle")
       const products=await page.locator(".card-body b").allTextContents()
      console.log(products)
        //select ZARA COAT 3
        const count=await items.count()
        console.log(count)
        for(let i=0;i<count;i++)
            {
              if( await items.nth(i).locator("b").textContent()==productName)
                {
                    // now add to cart
                   await  items.nth(i).locator("text= Add to Cart").click()
                   break
                 }
              
            }
            //click on the cart button
            await cart.click()
            //verify the Zaracoat is presnt in the cart section
            //isVisible is not in the autowait hence we need to explicitley tell to wait
            await page.locator("div li").first().waitFor()
           const bool=await  page.locator("h3:has-text('Zara Coat 3')").isVisible()
            expect(bool).toBeTruthy()
            await page.locator("text=Checkout").click()//click on checkout
            //type ind in the select country field  , we need to enter the letters sequentially
            await page.locator("[placeholder='Select Country']").pressSequentially("ind")
            //wait for the suggestions to be present
            const countryDropDwons=  page.locator(".ta-item")
            await countryDropDwons.first().waitFor()
           const countriesCount= await countryDropDwons.locator("i").count()
            for(let i=0;i<countriesCount;i++)
                { 
                 const text= await countryDropDwons.nth(i).locator("text= India").textContent()
                 if(text==" India")
                    {
                        await countryDropDwons.nth(i).locator("text= India").click()
                        break
                    }
                }

                //now validate the email faded element  present before place order 
                const emailfade=await page.locator(".user__name label")
              await  expect(emailfade).toHaveText(email)
              await page.locator(".action__submit ").click()
              const confirmMessage= await page.locator("h1.hero-primary").textContent()
              console.log(confirmMessage)
             await expect(page.locator("h1.hero-primary")).toHaveText(" Thankyou for the order. ")
                //print the order id
                const orderid=await page.locator(".em-spacer-1 label.ng-star-inserted").textContent()
                console.log(orderid)
                //now verify the order is present in teh order page
                //click on the order page
                await page.locator("button[routerlink*='/dashboard/myorders']").click()
                //get the orderids
                //explecitely waiting
                await page.locator("tbody tr").first().waitFor()
               const rows= await page.locator("tbody tr")
               for(let i=0;i< await rows.count();i++){
                 const orderNumber=await  rows.nth(i).locator("th").textContent()
                 if( orderid.includes(orderNumber))
                  {
                    //now view 
                    await rows.nth(i).locator("button").first().click()
                  }

              }
              //now the order id shuld be matched
               const rowOrderid=await page.locator(".col-text").textContent()
                expect(rowOrderid.includes(orderid)).toBeTruthy()

            await page.pause()
        

       
       
    })