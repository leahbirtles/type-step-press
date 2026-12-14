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
  assert.equal(await rows.locator("dd").count(), 6);
  for (const field of await inputs.all())
    assert.ok(await field.evaluate((node) => node.labels.length));
  for (const [index, value] of [20, 1.5].entries())
    await inputs.nth(index).fill(String(value));
  assert.ok((await rows.innerText()).includes("101.25 px"));
  await page.getByRole("button", { name: "Compact", exact: true }).click();
  assert.deepEqual(
    await inputs.evaluateAll((nodes) => nodes.map((node) => node.value)),
    ["14", "1.12"],
  );
  await page.getByRole("button", { name: "Reader", exact: true }).click();
  assert.deepEqual(
    await inputs.evaluateAll((nodes) => nodes.map((node) => node.value)),
    ["18", "1.2"],
  );
  await page.getByRole("button", { name: "Poster", exact: true }).click();
  assert.deepEqual(
    await inputs.evaluateAll((nodes) => nodes.map((node) => node.value)),
    ["20", "1.5"],
  );
  await page.getByRole("button", { name: "Editorial", exact: true }).click();
  assert.deepEqual(
    await inputs.evaluateAll((nodes) => nodes.map((node) => node.value)),
    ["16", "1.33"],
  );
  await page.locator("#reset").click();
  assert.ok((await rows.innerText()).includes("39.06 px"));
  await page.setViewportSize({ width: 320, height: 640 });
  assert.ok(
    await page.evaluate(() => document.documentElement.scrollWidth <= 320),
  );
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
