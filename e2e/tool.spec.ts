import { expect, test, type Page } from "@playwright/test";
import { accessible, fits, openApp } from "./helpers";

/** 200 billable days, 40,020 of income, 50% contributions, 10,000 of costs. */
async function fill(page: Page) {
  await page.getByTestId("idle").fill("0");
  await page.getByTestId("income").fill("3335");
  await page.getByTestId("share").fill("50");
  await page.getByTestId("margin").fill("12,5");
  await page.getByTestId("cost-amount-1").fill("10000");
  for (const line of [2, 3, 4]) await page.getByTestId(`cost-amount-${String(line)}`).fill("0");
}

for (const [language, threshold, target] of [
  ["fr", "350,15\u00a0€", "401\u00a0€"],
  ["en", "€350.15", "€401"],
] as const) {
  test("computes the threshold, the target and the scenarios, " + language, async ({ page }) => {
    await openApp(page, language);
    await fill(page);
    await expect(page.getByTestId("billable")).toHaveText("200");
    // (40,020 x 1.5 + 10,000) / 200 = 350.15, then / 0.875 = 400.17.
    await expect(page.getByTestId("threshold")).toHaveText(threshold);
    await expect(page.getByTestId("target")).toHaveText(target);
    const rows = page.getByTestId("scenarios").getByRole("row");
    await expect(rows).toHaveCount(6);
    await expect(rows.first()).toContainText(language === "fr" ? "Non atteint" : "Not reached");
    await accessible(page);
    await fits(page);
    await page.screenshot({
      path: `test-results/filled-${language}-${String(page.viewportSize()?.width)}.png`,
      fullPage: true,
    });
  });
}

test("FICHE: blocks the result without a billable day", async ({ page }) => {
  await openApp(page);
  await page.getByTestId("idle").fill("366");
  await expect(page.getByTestId("failure")).toContainText("Aucun jour facturable");
  await expect(page.getByTestId("target")).toHaveCount(0);
});

test("FICHE: blocks the result when tenths of a day leave nothing", async ({ page }) => {
  await openApp(page);
  await page.getByTestId("leave").fill("25,1");
  await page.getByTestId("training").fill("5,2");
  await page.getByTestId("idle").fill("199,7");
  await expect(page.getByTestId("billable")).toHaveText("0");
  await expect(page.getByTestId("failure")).toContainText("Aucun jour facturable");
  await expect(page.getByTestId("target")).toHaveCount(0);
});

test("reads English thousands separators", async ({ page }) => {
  await openApp(page, "en");
  await page.getByTestId("income").fill("3,500");
  // The starting example: 64,860 to pay over 180 days.
  await expect(page.getByTestId("threshold")).toHaveText("€360.33");
});

test("FICHE: warns about an expense entered twice", async ({ page }) => {
  await openApp(page);
  await expect(page.getByTestId("repeated")).toHaveCount(0);
  await page.getByTestId("cost-add").click();
  await page.getByTestId("cost-name-5").fill("materiel");
  await page.getByTestId("cost-amount-5").fill("100");
  await expect(page.getByTestId("repeated")).toContainText("Matériel");
});

test("keeps the workflow usable at 320 px", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await openApp(page);
  await fill(page);
  await page.getByTestId("basis-turnover").click();
  // (40,020 + 10,000) / 0.5 / 200 = 500.20.
  await expect(page.getByTestId("threshold")).toHaveText("500,20\u00a0€");
  await page.getByTestId("share").fill("abc");
  await expect(page.getByTestId("failure")).toBeVisible();
  await accessible(page);
  await fits(page);
});
