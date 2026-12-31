import { expect, test } from "vitest";
import { parseNumber, ranges } from "./input";

test("reads French and English decimals and spaces", () => {
  expect(parseNumber("3\u202f500,50", ranges.amount, "fr")).toBe(3500.5);
  expect(parseNumber("12.5", ranges.days, "fr")).toBe(12.5);
});

test.each(["", "abc", "-4", "1,2,3", "1e3", "12,345", "101"])(
  "rejects %j as a percentage",
  (text) => {
    expect(parseNumber(text, ranges.percent, "fr")).toBeNull();
  },
);

test("accepts English thousands separators in English only", () => {
  expect(parseNumber("3,500", ranges.amount, "en")).toBe(3500);
  expect(parseNumber("3,500.50", ranges.amount, "en")).toBe(3500.5);
  expect(parseNumber("45,5", ranges.amount, "en")).toBe(45.5);
  // In French the comma is the decimal separator: 3,500 has three decimals.
  expect(parseNumber("3,500", ranges.amount, "fr")).toBeNull();
  for (const text of ["0,500", "3,50.5", "1,2,3", "3500,500"]) {
    expect(parseNumber(text, ranges.amount, "en")).toBeNull();
  }
});

test("reads Swiss thousands separators, only in groups of three", () => {
  expect(parseNumber("3'500", ranges.amount, "fr")).toBe(3_500);
  expect(parseNumber("1\u2019234\u2019567.50", ranges.amount, "en")).toBe(1_234_567.5);
  expect(parseNumber("3\u2009500", ranges.amount, "fr")).toBe(3_500);
  expect(parseNumber("3'50", ranges.amount, "fr")).toBeNull();
});
