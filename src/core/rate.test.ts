import { describe, expect, test } from "vitest";
import { billableDays, computeRates, type Plan, repeatedCosts, scenarios } from "./rate";

// 261 - 9 - 25 - 5 - 12 - 10 = 200 billable days.
const calendar = {
  weekdays: 261,
  holidays: 9,
  leave: 25,
  training: 5,
  prospecting: 12,
  admin: 10,
  idle: 0,
};
const plan: Plan = {
  calendar,
  income: 40_000,
  costs: [6_000, 4_000],
  contributions: { basis: "income", share: 0.5 },
  margin: 0.125,
};

function rates(value: Plan) {
  const result = computeRates(value);
  if (!result.ok) throw Error(result.failure);
  return result.rates;
}

describe("rates", () => {
  test("contributions on income: 40,000 + 20,000 + 10,000 over 200 days", () => {
    expect(billableDays(calendar)).toBe(200);
    // 70,000 / 200 = 350, then 70,000 / 0.875 / 200 = 400.
    expect(rates(plan)).toEqual({ billableDays: 200, costs: 10_000, threshold: 350, target: 400 });
  });

  test("contributions on turnover are paid by the turnover itself", () => {
    const micro = {
      ...plan,
      contributions: { basis: "turnover", share: 0.25 } as const,
      margin: 0,
    };
    // 50,000 / 0.75 / 200 = 333.33, so 334 once rounded up.
    expect(rates(micro).threshold).toBeCloseTo(333.333, 2);
    expect(rates(micro).target).toBe(334);
  });

  test("FICHE: each cost is counted once in the threshold and in the target", () => {
    const more = { ...plan, costs: [...plan.costs, 2_000] };
    expect(rates(more).costs - rates(plan).costs).toBe(2_000);
    expect(rates(more).threshold - rates(plan).threshold).toBe(10);
    // At the target, turnover minus every charge is exactly the 12.5% margin: nothing paid twice.
    const full = scenarios(plan, 400).at(-1);
    expect(full).toMatchObject({ turnover: 80_000, margin: 10_000, marginShare: 0.125 });
  });

  test("FICHE: refuses to compute without a billable day", () => {
    for (const idle of [200, 250]) {
      const result = computeRates({ ...plan, calendar: { ...calendar, idle } });
      expect(result).toEqual({ ok: false, failure: "noBillableDay" });
    }
  });

  test("FICHE: refuses to compute when tenths of a day leave exactly nothing", () => {
    // 261 - 9 - 25.1 - 5.2 - 12 - 10 = 199.7, which floating point misses by 3e-14.
    const tenths = { ...calendar, leave: 25.1, training: 5.2, idle: 199.7 };
    expect(billableDays(tenths)).toBe(0);
    expect(computeRates({ ...plan, calendar: tenths })).toEqual({
      ok: false,
      failure: "noBillableDay",
    });
    expect(billableDays({ ...tenths, idle: 199.6 })).toBe(0.1);
  });

  test("refuses hundredths of a percent that add up to the whole turnover", () => {
    // Typed percentages are divided by 100, as readPlan does.
    const share = (hundredths: number) => Number((hundredths / 100).toFixed(2)) / 100;
    for (let hundredths = 1; hundredths < 10_000; hundredths += 1) {
      const contributions = { basis: "turnover", share: share(hundredths) } as const;
      const margin = share(10_000 - hundredths);
      expect(computeRates({ ...plan, contributions, margin }).ok).toBe(false);
    }
  });

  test("refuses shares that eat the whole turnover", () => {
    const heavy = { ...plan, contributions: { basis: "turnover", share: 0.9 } as const };
    expect(computeRates({ ...heavy, margin: 0.1 })).toEqual({
      ok: false,
      failure: "sharesTooHigh",
    });
  });

  test("does not round an exact amount up by one euro", () => {
    expect(rates({ ...plan, margin: 0 }).target).toBe(350);
  });
});

describe("scenarios", () => {
  test("the same rate loses its margin when fewer days are sold", () => {
    const rows = scenarios(plan, 400);
    expect(rows.map((row) => row.occupancy)).toEqual([0.5, 0.6, 0.7, 0.8, 0.9, 1]);
    // 100 days at 400 = 40,000 for 70,000 of charges.
    expect(rows[0]).toMatchObject({ days: 100, turnover: 40_000, margin: -30_000 });
  });

  test("contributions on turnover follow the turnover", () => {
    const micro = { ...plan, contributions: { basis: "turnover", share: 0.25 } as const };
    // 160 days x 400 = 64,000; 48,000 left after contributions; 50,000 to pay.
    expect(scenarios(micro, 400)[3]?.margin).toBeCloseTo(-2_000, 6);
  });

  test("a zero rate has no margin share", () => {
    expect(scenarios(plan, 0)[5]?.marginShare).toBe(0);
  });
});

test("FICHE: spots the same expense entered twice, whatever the case and accents", () => {
  const lines = [
    { name: "Matériel", amount: 900 },
    { name: "Abonnements IA", amount: 40 },
    { name: " materiel ", amount: 300 },
    { name: "abonnements-ia", amount: 0 },
    { name: "", amount: 5 },
    { name: "", amount: 5 },
  ];
  expect(repeatedCosts(lines)).toEqual(["Matériel"]);
  const tools = ["C++", "C#", "c++"].map((name) => ({ name, amount: 10 }));
  expect(repeatedCosts(tools.slice(0, 2))).toEqual([]);
  expect(repeatedCosts(tools)).toEqual(["C++"]);
});
