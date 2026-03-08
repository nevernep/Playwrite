// tests/debug_consolelog.spec.js
const { test, expect } = require("@playwright/test");

const BASE_URL = "https://www.saucedemo.com/";

test.describe("📝 Debug Console.log - SauceDemo", () => {

  test.beforeEach(async ({ page }) => {
    await page.goto(BASE_URL, { waitUntil: "domcontentloaded", timeout: 60000 });
    await page.locator("#user-name").fill("standard_user");
    await page.locator("#password").fill("secret_sauce");
    await page.locator("#login-button").click();
    await expect(page).toHaveURL(/inventory/);
  });

  test("TC01 - debug console.log sort A to Z", async ({ page }) => {

    // 1. ดึงค่า dropdown
    const selected = await page.locator(".product_sort_container").inputValue();
    console.log("👉 selected value:", selected);

    // 2. ดึงชื่อสินค้าบนหน้าจอ
    const names = await page.locator(".inventory_item_name").allTextContents();
    console.log("👉 names on page:", names);

    // 3. เรียงเอง
    const sorted = [...names].sort();
    console.log("👉 sorted names:", sorted);

    // 4. เปรียบเทียบ
    console.log("👉 is equal:", JSON.stringify(names) === JSON.stringify(sorted));

    expect(names).toEqual(sorted);
  });

});