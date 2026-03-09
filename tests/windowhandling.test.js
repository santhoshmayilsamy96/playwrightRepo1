import {test,expect, chromium} from "@playwright/test"

test("window handling",async()=>{
  const browser = await chromium.launch();
  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto("https://letcode.in/window");
  const [multipage]= await Promise.all([
    context.waitForEvent('page'),
    page.locator('#home').click()
  ])
  const allpages =  multipage.context().pages();
  console.log(allpages.length)
  await allpages[0].bringToFront();
  for(const char of allpages){
     console.log(await char.title())
  }

  // to handle the dynamic pages and hidden and visible elements in DOM
  // await page.locator().waitFor({state:"hidden"})
  // const loginpage = await page.locator("")
  // await loginpage.waitFor({state:"visible"})

 
})