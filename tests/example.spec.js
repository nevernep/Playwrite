const { test, expect } = require("@playwright/test");

test("My first test", async ({page}) => {
  expect(12).toBe(12);
});

test.skip("My second test", async ({page}) => {
  expect(100).toBe(101);
});

test("My third test", async ({page}) => {
  expect(2.2).toBe(2.2);
});

test("My fourth test", async ({page}) => {
  expect("Suriya Pinitkan").toContain("Suriya");
  expect(true).toBeTruthy();
});

test("My fifth test", async ({page}) => {
  expect(false).toBeFalsy();
});

test("My sixth test", async ({page}) => {
  expect("Suriya Pinitkan".includes("Pinitkan")).toBeTruthy();
});