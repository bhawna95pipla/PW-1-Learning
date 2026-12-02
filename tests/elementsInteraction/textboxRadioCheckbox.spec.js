import{test, expect} from '@playwright/test';

test('Input Handling', async({page}) => {

    await page.goto("https://testautomationpractice.blogspot.com");

    await page.locator("#name").fill("Sam");
    const username = await page.locator("#name").inputValue();
    console.log(username);

    await page.locator("#email").pressSequentially("abcd@gmail");
   
    await page.locator("#email").clear();
    
});


test.only('Validate & Handle TextBox fields', async({page}) => {

await page.goto("https://testautomationpractice.blogspot.com");

await expect(page.locator("#email")).toBeVisible();
await expect(page.locator("#email")).toBeEmpty();
await expect(page.locator("#email")).toBeEditable();
await expect(page.locator("#email")).toBeEnabled();

await page.fill("#email", "abd@gmail.com");

await page.locator("[class*= 'search-input']").focus();
await page.locator("[class*= 'search-input']").fill("Hello");
await page.keyboard.press("Enter");


});


test('Handle Radio Buttons', async({page}) => {

await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html");

await page.check("//input[@value='standard']");

await expect(await page.locator("//input[@value='standard']")).toBeChecked();
await expect(await page.locator("//input[@value='standard']").isChecked()).toBeTruthy();

await expect(await page.locator("//input[@value='express']").isChecked()).toBeFalsy();
});


test('Handle CheckBox', async({page}) => {

await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html");

await page.check("//input[@role='checkbox']");

await expect(await page.locator("//input[@role='checkbox']")).toBeChecked();
await expect(await page.locator("//input[@role='checkbox']").isChecked()).toBeTruthy();

await page.uncheck("//input[@role='checkbox']");
await expect(await page.locator("//input[@role='checkbox']").isChecked()).toBeFalsy();
});


