//Pure test case and assertions

import{test, expect} from '@playwright/test';
import{ LoginPage } from '../pages/LoginPage';

let url="https://rahulshettyacademy.com/client"
let email="testnHNK@gmail.com"
let password="Testing@1234"
let incorrectpwd="Test"
let lp:LoginPage

test.beforeEach(async ({page})=>
{
lp=new LoginPage(page)
await lp.launchURL(url)

})

//To run the below command for run the specific cases such as smoke or regression
// npx playwright test tests/DashboardPageTest.spec.ts
// npx playwright test -g '@smoke'

test("Valid login test",{tag:['@smoke','@regression']}, async({page})=>
{
//const lp=new LoginPage(page)
//await lp.launchURL(url)
await lp.loginIntoApplication(email,password)
await expect(lp.homePageIdentifier).toBeVisible()
})

test("Invalid login test",{tag:'@regression'}, async({page})=>
{
//const lp=new LoginPage(page)
//await lp.launchURL(url)
await lp.loginIntoApplication(email,incorrectpwd)
await expect(lp.errorMessage).toHaveText("Incorrect email or password.")
})