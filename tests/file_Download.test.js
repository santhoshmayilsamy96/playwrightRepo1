import {test} from "@playwright/test"

test("File download",async({page})=>{
    await page.goto();

    //one way of downloading the file using promoise and waitforEvent
    const [download] = Promise.all([
        page.waitForEvent('download'),
        page.click("")
    ])
    const filename = download.suggestedFilename();
    await download.saveAs(`downloads/${filename}`)

    //second way of downloading the file using event listner

    page.on('download',async (download)=>{
        await download.saveAs(download.suggestedFilename())
    })
    await page.click("")

})