const {test,expect}=require("@playwright/test")
test("Calender Playwright", async ({page})=>
    {
        const monthNumber="6"
        const date="8"
        const year="2025"
        const expectedList=[monthNumber,date,year]
        await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/offers")
        await page.locator(".react-date-picker__wrapper").click()// it will open the date selction
        await page.locator(".react-calendar__navigation__label").click()//it will open the current date
        //we need to clcik again to get year selection
        await page.locator(".react-calendar__navigation__label").click()
        await page.getByText(year).click()
        //now select the month
        //use wait here
        await page.locator(".react-calendar__year-view__months__month").first().waitFor()
        await page.locator(".react-calendar__year-view__months__month").filter({hasText:"June"}).click()
        //above step can be written as follows
       // await page.locator(".react-calendar__year-view__months__month").nth(Number(monthNumber)-1).click()
        await page.locator("//abbr[text()='"+date+"']").click()

        //now validate the date ,so get the common attribute of teh date, month & year & iterate over
         const inputs= page.locator(".react-date-picker__inputGroup__input")
         for(let i=0;  i< inputs.length;i++)
            {
               const value= inputs[i].getAttribute("value")
               expect(value).toEqual(expectedList[i])
            }
        await page.pause()






    }
)