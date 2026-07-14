import { test, expect } from '@playwright/test';



test('Calendar validations', async ({ page }) => {

    const month = "8";
    const date = "20";
    const year = "2026";

    await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/offers");

    await page.locator(".react-date-picker__inputGroup").click();
    await page.locator(".react-calendar__navigation__label").click();
    await page.locator(".react-calendar__navigation__label").click();
    await page.locator(".react-calendar__decade-view__years__year").filter({ hasText: year }).click();
    await page.locator(".react-calendar__year-view__months__month").nth(Number(month - 1)).click();
    await page.locator("//abbr[text()='" + date + "']").click();


});