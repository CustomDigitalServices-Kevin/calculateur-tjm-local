import { describe, expect, test } from "vitest";
import {
  billableDays,
  computeRates,
  incomeFrom,
  outcome,
  type Plan,
  repeatedCosts,
  scenarios,
} from "./rate";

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
    expect(rates(micro).threshold).toBe(333.34);
    expect(rates(micro).target).toBe(334);
  });

  test("FICHE: each cost is counted once in the threshold and in the target", () => {
    const more = { ...plan, costs: [...plan.costs, 2_000] };
    expect(rates(more).costs - rates(plan).costs).toBe(2_000);
    expect(rates(more).threshold - rates(plan).threshold).toBe(10);
    // At the target, turnover minus every charge is exactly the 12.5% margin: nothing paid twice.
    const full = scenarios(plan, 400).at(-1);
    // 80,000 - 70,000 of charges, shared between 1 of income and 0.5 of contributions.
    expect(full).toMatchObject({ turnover: 80_000, outcome: { gap: 6_666, reached: true } });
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

  test("blames the margin alone when contributions are based on income", () => {
    const failure = { ok: false, failure: "marginTooHigh" };
    expect(computeRates({ ...plan, margin: 1 })).toEqual(failure);
    // Lowering the contributions would not help here either.
    const contributions = { basis: "turnover", share: 0.45 } as const;
    expect(computeRates({ ...plan, contributions, margin: 1 })).toEqual(failure);
  });

  test("does not round an exact amount up by one euro", () => {
    expect(rates({ ...plan, margin: 0 }).target).toBe(350);
  });
});

describe("income left by a rate", () => {
  test("contributions on income: 80,000 minus 10,000, shared between income and 50%", () => {
    expect(incomeFrom(plan, 80_000)).toBeCloseTo(46_666.67, 2);
    // Nothing earned: expenses are lost, and a loss pays no contributions.
    expect(incomeFrom(plan, 4_000)).toBe(-6_000);
  });

  test("keeps the exact cent of the monthly income", () => {
    const micro: Plan = {
      ...plan,
      costs: [3_960],
      contributions: { basis: "turnover", share: 0.2 },
    };
    // (200.02 x 180 x 0.8 - 3,960) / 12 = 2,070.24, which floats just below in binary.
    expect(outcome(micro, 200.02 * 180).monthly).toBe(2_070.24);
  });

  test("contributions on turnover are due even without a profit", () => {
    const micro = { ...plan, contributions: { basis: "turnover", share: 0.25 } as const };
    expect(incomeFrom(micro, 80_000)).toBe(50_000);
    expect(incomeFrom(micro, 4_000)).toBe(-7_000);
  });

  test("the threshold is the first rate that reaches the target income, whatever the plan", () => {
    let seed = 11;
    const draw = (limit: number) => {
      seed = (seed * 48_271) % 2_147_483_647;
      return seed % limit;
    };
    for (let run = 0; run < 2_000; run++) {
      const drawn: Plan = {
        calendar: { ...calendar, idle: draw(199) },
        income: draw(200_000),
        costs: [draw(20_000), draw(9_000)],
        contributions: { basis: draw(2) ? "turnover" : "income", share: draw(80) / 100 },
        margin: draw(19) / 100,
      };
      const { threshold, target, billableDays: days } = rates(drawn);
      // The displayed threshold is enough, one cent less is not.
      const reached = outcome(drawn, threshold * days);
      expect(reached.reached).toBe(true);
      expect(reached.monthly).toBeGreaterThanOrEqual(drawn.income / 12);
      const short = outcome(drawn, (threshold - 0.01) * days);
      expect(short.reached).toBe(false);
      expect(short.gap).toBeLessThan(0);
      expect(short.monthly).toBeLessThan(drawn.income / 12);
      expect(target).toBeGreaterThanOrEqual(threshold);
    }
  });
});

describe("scenarios", () => {
  test("the same rate loses its margin when fewer days are sold", () => {
    const rows = scenarios(plan, 400);
    expect(rows.map((row) => row.occupancy)).toEqual([0.5, 0.6, 0.7, 0.8, 0.9, 1]);
    // 100 days at 400 = 40,000 for 70,000 of charges.
    expect(rows[0]).toMatchObject({ days: 100, turnover: 40_000, outcome: { gap: -20_000 } });
  });

  test("contributions on turnover follow the turnover", () => {
    const micro = { ...plan, contributions: { basis: "turnover", share: 0.25 } as const };
    // 160 days x 400 = 64,000; 48,000 left after contributions; 50,000 to pay.
    expect(scenarios(micro, 400)[3]?.outcome.gap).toBe(-2_000);
  });

  test("a zero rate loses the expenses and the whole target", () => {
    expect(scenarios(plan, 0)[5]?.outcome).toEqual({
      monthly: -833.34,
      gap: -50_000,
      reached: false,
    });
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
