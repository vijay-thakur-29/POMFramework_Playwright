//Pure test case and assertions

import{test, expect} from '@playwright/test';
import{ LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import datas from '../testdata/dd.json';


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
await lp.loginIntoApplication(data.email,data.password)
await expect(lp.homePageIdentifier).toBeVisible()
await dp.searchAddAndViewProductDetails(data.productName,0)
await expect (dp.viewPageProductName).toHaveText(data.productName)
})}


// To install the xlsx by using the below command
//npm install xlsx
//npm install --save-dev xlsx (To install the dependency inside the DEV dependencies under the
//file package.json)