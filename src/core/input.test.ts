import { expect, test } from "vitest";
import { parseNumber, ranges } from "./input";

test("reads French and English decimals and spaces", () => {
  expect(parseNumber("3\u202f500,50", ranges.amount)).toBe(3500.5);
  expect(parseNumber("12.5", ranges.days)).toBe(12.5);
});

test.each(["", "abc", "-4", "1,2,3", "1e3", "12,345", "101"])(
  "rejects %j as a percentage",
  (text) => {
    expect(parseNumber(text, ranges.percent)).toBeNull();
  },
);
