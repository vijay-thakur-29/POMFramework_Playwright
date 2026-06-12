# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: LoginPageTest.spec.ts >> Invalid login test
- Location: tests\LoginPageTest.spec.ts:31:5

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator: locator('#toast.container')
Expected: "Incorrect email or password."
Timeout: 10000ms
Error: element(s) not found

Call log:
  - Expect "toHaveText" with timeout 10000ms
  - waiting for locator('#toast.container')

```

```yaml
- banner:
  - text: Ecom
  - link " dummywebsite@rahulshettyacademy.com":
    - /url: emailto:dummywebsite@rahulshettyacademy.com
  - link "":
    - /url: "#"
  - link "":
    - /url: "#"
  - link "":
    - /url: "#"
  - link "":
    - /url: "#"
- heading "We Make Your Shopping Simple" [level=3]
- heading "Practice Website for Rahul Shetty Academy Students" [level=1]:
  - text: Practice Website for
  - emphasis: Rahul Shetty Academy
  - text: Students
- link "Register":
  - /url: "#/auth/register"
- paragraph: Register to sign in with your personal account
- heading "Log in" [level=1]
- text: Email
- textbox "email@example.com": testnHNK@gmail.com
- text: Password
- textbox "enter your passsword": Test
- button "Login"
- link "Forgot password?":
  - /url: "#/auth/password-new"
- paragraph: Don't have an account? Register here
- heading "Why People Choose Us?" [level=1]
- text: 
- heading "3546540" [level=1]
- paragraph: Successfull Orders
- text: 
- heading "37653" [level=1]
- paragraph: Customers
- text: 
- heading "3243" [level=1]
- paragraph: Sellers
- text: 
- heading "4500+" [level=1]
- paragraph: Daily Orders
- text: 
- heading "500+" [level=1]
- paragraph: Daily New Customer Joining
```

# Test source

```ts
  1  | //Pure test case and assertions
  2  | 
  3  | import{test, expect} from '@playwright/test';
  4  | import{ LoginPage } from '../pages/LoginPage';
  5  | 
  6  | let url="https://rahulshettyacademy.com/client"
  7  | let email="testnHNK@gmail.com"
  8  | let password="Testing@1234"
  9  | let incorrectpwd="Test"
  10 | let lp:LoginPage
  11 | 
  12 | test.beforeEach(async ({page})=>
  13 | {
  14 | lp=new LoginPage(page)
  15 | await lp.launchURL(url)
  16 | 
  17 | })
  18 | 
  19 | //To run the below command for run the specific cases such as smoke or regression
  20 | // npx playwright test tests/DashboardPageTest.spec.ts
  21 | // npx playwright test -g '@smoke'
  22 | 
  23 | test("Valid login test",{tag:['@smoke','@regression']}, async({page})=>
  24 | {
  25 | //const lp=new LoginPage(page)
  26 | //await lp.launchURL(url)
  27 | await lp.loginIntoApplication(email,password)
  28 | await expect(lp.homePageIdentifier).toBeVisible()
  29 | })
  30 | 
  31 | test("Invalid login test",{tag:'@regression'}, async({page})=>
  32 | {
  33 | //const lp=new LoginPage(page)
  34 | //await lp.launchURL(url)
  35 | await lp.loginIntoApplication(email,incorrectpwd)
> 36 | await expect(lp.errorMessage).toHaveText("Incorrect email or password.")
     |                               ^ Error: expect(locator).toHaveText(expected) failed
  37 | })
```