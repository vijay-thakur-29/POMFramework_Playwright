//Pure test case and assertions

import{test, expect} from '@playwright/test';
import{ LoginPage } from '../pages/LoginPage';
import loginData from '../testdata/login.json'

let lp:LoginPage

test.beforeEach(async ({page})=>
{
lp=new LoginPage(page)
await lp.launchURL(loginData.url)

})

//To run the below command for run the specific cases such as smoke or regression
// npx playwright test tests/DashboardPageTest.spec.ts
// npx playwright test -g '@smoke'

test("Valid login test",{tag:['@smoke','@regression']}, async({page})=>
{
//const lp=new LoginPage(page)
//await lp.launchURL(url)
await lp.loginIntoApplication(loginData.email,loginData.password)
await expect(lp.homePageIdentifier).toBeVisible()
})

test("Invalid login test",{tag:'@regression'}, async({page})=>
{
//const lp=new LoginPage(page)
//await lp.launchURL(url)
await lp.loginIntoApplication(loginData.email,loginData.incorrectpwd)
await expect(lp.errorMessage).toHaveText("Incorrect email or password.")
})