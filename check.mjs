import assert from "node:assert/strict";
import { chromium } from "playwright-core";
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (error) => errors.push(error));
  await page.goto(new URL("index.html", import.meta.url).href);
  const rows = page.locator("dl");
  const inputs = page.locator("input");
  assert.ok((await rows.innerText()).includes("39.06 px"));
} finally {
  await browser.close();
}
