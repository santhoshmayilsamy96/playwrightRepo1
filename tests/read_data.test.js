import {test} from "@playwright/test"

test("read data from excel",async({page})=>{
    const XLSX = require('xlsx')

    function readData(filepath,sheetname){
        const workbook = XLSX.readFile(filepath)
        const sheet = workbook.Sheets[sheetname]
        const data = XLSX.utils.sheet_to_json(sheet)
        return data;
    }

    const getData = readData('C:\\Users\\santhosh\\Desktop\\playwright.xlsx','sample')

    console.log(getData)
   for(let s of getData){
    console.log(s.username)
   }
})