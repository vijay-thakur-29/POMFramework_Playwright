//Pure test case and assertions

import{test, expect} from '@playwright/test';
import{ LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import {ExcelUtils} from '../utils/ExcelUtils'
//import datas from '../testdata/dd.json';
import path from 'path'

const filePath=path.join(__dirname,"../testdata/excel.xlsx")
const sheetName="Login"
let datas: any
try
{
    datas=ExcelUtils.getExcelData(filePath,sheetName)
}
catch(e)
{

}
console.log(datas)
let lp:LoginPage
let dp:DashboardPage

test.beforeEach(async ({page})=>
{
lp=new LoginPage(page)
dp=new DashboardPage(page)

})

for(let data of datas)
{
test(`@Validate the product details on the view page for ${data.productName}`, async()=>
{
await lp.launchURL(data.url)
await lp.loginIntoApplication(data.username,data.password)
await expect(lp.homePageIdentifier).toBeVisible()
await dp.searchAddAndViewProductDetails(data.productName,0)
await expect (dp.viewPageProductName).toHaveText(data.productName)
})}


// To install the xlsx by using the below command
//npm install xlsx
//npm install --save-dev xlsx (To install the dependency inside the DEV dependencies under the
//file package.json)

//To install the allure report commands
//npm install --save-dev allure-commandline
//npm install --save-dev allure-playwright

//To install the Allure report via commandline
//npm install --save-dev allure-commandline

//To generate the allure report via command
//npx allure serve allure-results

//To run the command after changing the package.json for smoketest,regressiontest,fulltest
//npm run smokeTest

//To generate the monocart report. Also To run the command after changing the package.json
//npm i -D monocart-reporter

//Jenkins Password: test*123
//Jenkins download URL: https://www.jenkins.io/download/
//d9d56da32fd04facbf5afed41f433340
//C:\Users\dell\.jenkins\secrets\initialAdminPassword