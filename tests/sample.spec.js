const { test, expect } = require("@playwright/test")

test("My first test", async function ({page}) {
  expect(12).toBe(12)
})

test.skip("My Second test", async function ({page}) {
     expect(12).toBe(102)
})

test("My Third test", async function ({page}) {
     expect(1.0).toBe(1.0)
}) 

test("My Fourth test", async function ({page}) {
     expect("Yash Mahajan").toContain( "Yash Mahajan")
})
test("My Fifth test", async function ({page}) {
     expect("Yash Mahajan".includes("mahajan")).toBeFalsy
})