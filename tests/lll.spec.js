const { test, expect } = require('@playwright/test')
const { LoginPage } = require('../pageobject/LoginPage');

test('@web Playwright Special locators', async ({ page }) => {

    const email = "abc@gmail.com";
    const pwd = "Test";
    const loginPage = new LoginPage(page);
    loginPage.goTo();
    loginPage.validLogin(email, pwd);

    // await page.goto("https://rahulshettyacademy.com/angularpractice/");
    // await page.locator('[name="email"]').fill("abc@gmail.com");
    // await page.getByLabel("Check me out if you Love IceCreams!").click();
    // await page.getByLabel("Employed").check();
    // await page.getByLabel("Gender").selectOption("Female");
    // await page.getByPlaceholder("Password").fill("Test");
    // await page.getByRole("button", { name: "Submit" }).click();

    await page.getByText("Success! The Form has been submitted successfully!.").click();
    await page.getByRole("link", { name: "Shop" }).click();

    await page.locator("app-card").filter({ hasText: 'Nokia Edge' }).getByRole("button", { name: "Add" }).click();

});




