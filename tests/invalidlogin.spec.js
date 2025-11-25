const { test, expect } = require("@playwright/test")

test("Login in to application", async function ({page}) {
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    await page.getByPlaceholder("Username").type("Admin",{delay:100})
    await page.getByPlaceholder("Password").type("admin1234", {delay:100})
    await page.locator("//button[@type='submit']").click()
    // await expect(page).toHaveURL('/dashboard')
    await page.getByAltText("profile picture").click()
    await page.getByText("Logout").click()
    await expect(page).toHaveURL(/login/)

})

