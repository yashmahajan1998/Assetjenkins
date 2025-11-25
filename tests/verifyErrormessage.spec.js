const { test, expect } = require("@playwright/test")

test("verify error message", async function ({page}) {
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    await page.getByPlaceholder("Username").type("Admin",{delay:100})
    await page.getByPlaceholder("Password").type("Admin123", {delay:100})
    await page.locator("//button[@type='submit']").click()
    // await expect(page).toHaveURL('/dashboard')
    const erromessage = await page.locator("//p[contains(@class,'alert-content-text')]").textContent()
    console.log("errormessage is" + erromessage)
    expect(erromessage.includes("Invalid")).toBeTruthy()
    expect(erromessage==="Invalid credentials").toBeTruthy()
})

