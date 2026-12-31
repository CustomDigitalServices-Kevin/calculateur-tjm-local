import { expect, test } from "vitest";
import { easter, frenchYear } from "./year";

test("finds Easter", () => {
  const dates = [2008, 2024, 2025, 2026, 2027, 2028, 2038].map((year) =>
    new Date(easter(year)).toISOString().slice(0, 10),
  );
  expect(dates).toEqual([
    "2008-03-23",
    "2024-03-31",
    "2025-04-20",
    "2026-04-05",
    "2027-03-28",
    "2028-04-16",
    "2038-04-25",
  ]);
});

test("counts weekdays and French public holidays on weekdays", () => {
  expect(frenchYear(2026)).toEqual({ weekdays: 261, holidays: 9 });
  // 1 May, 8 May, 15 August and 25 December 2027 fall on a weekend.
  expect(frenchYear(2027)).toEqual({ weekdays: 261, holidays: 7 });
  expect(frenchYear(2028)).toEqual({ weekdays: 260, holidays: 9 });
  // Ascension Day was 1 May 2008: a single day off.
  expect(frenchYear(2008)).toEqual({ weekdays: 262, holidays: 9 });
});
