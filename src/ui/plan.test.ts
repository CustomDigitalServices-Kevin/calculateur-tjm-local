import { expect, test } from "vitest";
import { example, readPlan } from "./plan";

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
