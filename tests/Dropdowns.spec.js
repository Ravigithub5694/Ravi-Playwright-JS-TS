const {test,expect}=require("@playwright/test")
const { text } = require("stream/consumers")

test("Static DropDowns", async ({browser,page})=>
{
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/")
    const username=page.locator("#username")
    const signIn=page.locator("#signInBtn")
    const documentLink=page.locator("[href*='documents-request']")
    const dropDwon=page.locator("select.form-control")
    await dropDwon.selectOption("Teacher")
    //selecting radio buttons
    await page.locator("input[value='user']").click()
    await page.locator("#okayBtn").click()
    //assertions
   //console.log( await expect(page.locator("input[value='user']").isChecked()))
   //or
   //await expect(await page.locator("input[value='user']")).toBeChecked()
   //checkbox
   await page.locator("#terms").click()
  //await  expect( page.locator("#terms")).toBeChecked();
    expect(await page.locator("#terms").isChecked()).toBeTruthy()
    //to check if an element has attribute here it should has blinking text
    await expect(documentLink).toHaveAttribute("class","blinkingText")
    //await page.pause();

}
)

test("child Windows",async({browser})=>
{
    const context=await browser.newContext()
   const page= await context.newPage()
   const username=page.locator("#username")
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/")
    const documentLink=page.locator("[href*='documents-request']")
    //we need to inform before that new page will be opened
 // any promise has 3 steps pending, rejected & fulfilled
 //to make the steps to be executed parallely
 const [newPage]=await Promise.all(
    [
    context.waitForEvent('page'),//waits for if any new page is opened/ listen for new oage
    documentLink.click(),
    ]
 )
  const text= await newPage.locator(".red").textContent()
 console.log(text)
 const email=text.split('@')[1].split(' ')[0]//getting the email from the text
 console.log(email)
//place the emial into parent window so use Page not newPage
await page.locator("#username").fill(email)
//await page.pause()
console.log(await page.locator("#username").textContent())


})