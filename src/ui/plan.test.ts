import { expect, test } from "vitest";
import { en } from "../i18n/en";
import { fr } from "../i18n/fr";
import { exampleFor, readPlan } from "./plan";

const example = exampleFor(2026);

test("turns monthly amounts into yearly ones and percentages into shares", () => {
  const plan = readPlan(example, "fr");
  expect(plan?.income).toBe(42_000);
  // 1,200 a year, then 60, 50 and 120 a month.
  expect(plan?.costs).toEqual([1_200, 720, 600, 1_440]);
  expect(plan?.contributions.share).toBe(0.45);
});

test("refuses a plan with one unusable field", () => {
  expect(readPlan({ ...example, margin: "x" }, "fr")).toBeNull();
  expect(readPlan({ ...example, calendar: { ...example.calendar, idle: "" } }, "fr")).toBeNull();
  const costs = example.costs.map((cost) => ({ ...cost, amount: "?" }));
  expect(readPlan({ ...example, costs }, "fr")).toBeNull();
});

test("reads English thousands separators", () => {
  expect(readPlan({ ...example, income: "3,500.50" }, "en")?.income).toBe(42_006);
  expect(readPlan({ ...example, income: "3,500.50" }, "fr")).toBeNull();
});

test("messages give every limit of the field", () => {
  expect(fr.invalid.days).toMatch(/366.*une décimale/);
  expect(fr.invalid.amount).toMatch(/10 000 000.*deux décimales/);
  expect(fr.invalid.percent).toMatch(/100.*deux décimales/);
  expect(en.invalid.days).toMatch(/366.*one decimal/);
  expect(en.invalid.amount).toMatch(/10,000,000.*two decimals/);
  expect(en.invalid.percent).toMatch(/100.*two decimals/);
});

test("starts on the calendar of the year", () => {
  expect(exampleFor(2027)).toMatchObject({
    year: 2027,
    calendar: { weekdays: "261", holidays: "7", leave: "25" },
  });
});
