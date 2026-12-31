import { expect, test, type Page } from "@playwright/test";
import { accessible, fits, openApp } from "./helpers";

/** 200 billable days, 40,020 of income, 50% contributions, 10,000 of costs. */
async function fill(page: Page) {
  await page.getByTestId("weekdays").fill("261");
  await page.getByTestId("holidays").fill("9");
  await page.getByTestId("idle").fill("0");
  await page.getByTestId("income").fill("3335");
  await page.getByTestId("share").fill("50");
  await page.getByTestId("margin").fill("12,5");
  await page.getByTestId("cost-amount-1").fill("10000");
  for (const line of [2, 3, 4]) await page.getByTestId(`cost-amount-${String(line)}`).fill("0");
}

for (const [language, threshold, target] of [
  ["fr", "350,15\u00a0€", "401\u00a0€"],
  ["en", "$350.15", "$401"],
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
  await page.getByTestId("weekdays").fill("261");
  await page.getByTestId("holidays").fill("9");
  await page.getByTestId("leave").fill("25,1");
  await page.getByTestId("training").fill("5,2");
  await page.getByTestId("idle").fill("199,7");
  await expect(page.getByTestId("billable")).toHaveText("0");
  await expect(page.getByTestId("failure")).toContainText("Aucun jour facturable");
  await expect(page.getByTestId("target")).toHaveCount(0);
});

test("reads English thousands separators", async ({ page }) => {
  await openApp(page, "en");
  await page.getByTestId("holidays").fill("9");
  await page.getByTestId("income").fill("3,500");
  // The starting example: 64,860 to pay over 180 days, 360.333 rounded up.
  await expect(page.getByTestId("threshold")).toHaveText("$360.34");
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

test("shows what the user's own rate leaves, and uses it in the table", async ({ page }) => {
  await openApp(page);
  await fill(page);
  await page.getByTestId("own-rate").fill("400");
  // (80,000 - 10,000) / 1.5 / 12 = 3,888.89.
  await expect(page.getByTestId("own-income")).toContainText("3\u202f888,88\u00a0€ par mois");
  await expect(page.getByTestId("own-income")).toContainText("est atteint");
  await expect(page.getByTestId("scenarios").getByRole("row").last()).toContainText(
    "80\u202f000\u00a0€",
  );
  await page.getByTestId("own-rate").fill("300");
  await expect(page.getByTestId("own-income")).toContainText("2\u202f777,77\u00a0€ par mois");
  await expect(page.getByTestId("own-income")).toContainText("n'est pas atteint");
  await expect(page.getByTestId("summary")).toContainText("TJM de 300\u00a0€");
  await accessible(page);
  await fits(page);
  await page.getByTestId("own-rate").fill("");
  await expect(page.getByTestId("own-income")).toHaveCount(0);
  await expect(page.getByTestId("target")).toHaveText("401\u00a0€");
});

test("fills the weekdays and holidays of a year", async ({ page }) => {
  await page.clock.setFixedTime(new Date("2026-12-31T10:00:00"));
  await openApp(page);
  await page.getByTestId("year-2027").click();
  await expect(page.getByTestId("weekdays")).toHaveValue("261");
  await expect(page.getByTestId("holidays")).toHaveValue("7");
  await expect(page.getByTestId("billable")).toHaveText("182");
  await expect(page.getByTestId("year-2027")).toHaveAttribute("aria-pressed", "true");
  await page.getByTestId("leave").fill("30");
  await expect(page.getByTestId("year-2027")).toHaveAttribute("aria-pressed", "true");
  await page.getByTestId("holidays").fill("8");
  await expect(page.getByTestId("year-2027")).toHaveAttribute("aria-pressed", "false");
});

test("changes the currency, removes one line at a time and keeps odd names", async ({ page }) => {
  await openApp(page);
  await page.getByTestId("currency").selectOption("CHF");
  await expect(page.getByTestId("target")).toContainText("CHF");
  await expect(page.getByTestId("scenarios")).not.toContainText("€");
  await page.getByTestId("cost-remove-1").dblclick();
  await expect(page.getByTestId("cost-name-3")).toBeVisible();
  await page.getByTestId("cost-remove-3").press("Enter");
  await expect(page.getByTestId("cost-add")).toBeFocused();
  await page.getByTestId("cost-name-1").fill("$& {name}");
  await expect(page.getByTestId("cost-remove-1")).toHaveText("Supprimer $& {name}");
});

test("the sentence and the table agree around the threshold", async ({ page }) => {
  await openApp(page);
  await page.getByTestId("holidays").fill("9");
  await expect(page.getByTestId("threshold")).toHaveText("360,34\u00a0€");
  const full = page.getByTestId("scenarios").getByRole("row").last();
  await page.getByTestId("own-rate").fill("360,34");
  await expect(page.getByTestId("own-income")).toContainText("est atteint");
  await expect(full).not.toContainText("Non atteint");
  await page.getByTestId("own-rate").fill("360,33");
  await expect(page.getByTestId("own-income")).toContainText("3\u202f499,96\u00a0€ par mois");
  await expect(page.getByTestId("own-income")).toContainText("n'est pas atteint");
  await expect(full).toContainText("Non atteint");
  await expect(full).toContainText("-1\u00a0€");
  await expect(full).toContainText("3\u202f499\u00a0€");
});

test("stops at 30 expenses and keeps the keyboard focus", async ({ page }) => {
  await openApp(page);
  for (let line = 5; line <= 30; line++) await page.getByTestId("cost-add").click();
  await expect(page.getByTestId("full")).toContainText("30");
  await page.getByTestId("cost-add").press("Enter");
  await expect(page.getByTestId("cost-name-31")).toHaveCount(0);
  await page.getByTestId("cost-remove-30").press("Enter");
  await expect(page.getByTestId("cost-add")).toBeFocused();
  await expect(page.getByTestId("full")).toHaveCount(0);
});

test("asks before losing typed values, not before", async ({ page }) => {
  await openApp(page);
  let asked = 0;
  page.on("dialog", (dialog) => {
    asked += 1;
    void dialog.accept();
  });
  await page.reload();
  expect(asked).toBe(0);
  await page.getByTestId("income").fill("4000");
  await page.reload();
  expect(asked).toBe(1);
});
