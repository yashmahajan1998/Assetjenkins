const { test, expect } = require("@playwright/test")

test("Verify Application Title", async function ({page}) {
    await page.goto("http://google.com")
    const url = await page.url()
    console.log("Title is"+url )
})


test("Verify Application Title 1", async ({ page }) => {
  await page.goto("https://google.com");
  const title = await page.title();
    console.log("Title is: " + title);
    expect(page).toHaveTitle("Google")

  // Optional: Add an assertion
  await expect(page).toHaveTitle("Google");
});