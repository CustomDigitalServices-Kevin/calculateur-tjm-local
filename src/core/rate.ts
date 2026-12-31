/** Every amount is per year, in one currency, every share between 0 and 1. */
export interface Calendar {
  weekdays: number;
  holidays: number;
  leave: number;
  training: number;
  prospecting: number;
  admin: number;
  idle: number;
}

export type Basis = "turnover" | "income";

export interface Plan {
  calendar: Calendar;
  income: number;
  costs: readonly number[];
  /** Contributions, as a share of the turnover or of the target income. */
  contributions: { basis: Basis; share: number };
  /** Share of the price kept as a safety margin. */
  margin: number;
}

export type Failure = "noBillableDay" | "sharesTooHigh" | "marginTooHigh";

export interface Rates {
  billableDays: number;
  costs: number;
  /** Day rate that pays costs, contributions and target income, with no margin, rounded up to the cent. */
  threshold: number;
  /** Day rate including the margin, rounded up to a whole amount. */
  target: number;
}

export type Result = { ok: true; rates: Rates } | { ok: false; failure: Failure };

/** Days have one decimal at most: rounding to it removes the noise of binary fractions. */
export function billableDays(calendar: Calendar) {
  const { weekdays, holidays, leave, training, prospecting, admin, idle } = calendar;
  const days = weekdays - holidays - leave - training - prospecting - admin - idle;
  // Adding 0 turns -0 into 0.
  return Math.round(days * 10) / 10 + 0;
}

function total(values: readonly number[]) {
  return values.reduce((sum, value) => sum + value, 0);
}

/** Split the plan into what the turnover pays once and what grows with it. */
function burden(plan: Plan) {
  const { basis, share } = plan.contributions;
  const fixed = plan.income + total(plan.costs) + (basis === "income" ? plan.income * share : 0);
  return { fixed, variable: basis === "turnover" ? share : 0 };
}

/** Round up, without turning 500.00000000000006 into 501. */
function ceilTo(digits: number, value: number) {
  const scale = 10 ** digits;
  return Math.ceil(Number((value * scale).toFixed(6))) / scale;
}

export function computeRates(plan: Plan): Result {
  const days = billableDays(plan.calendar);
  if (days <= 0) return { ok: false, failure: "noBillableDay" };
  const { fixed, variable } = burden(plan);
  // Shares have four decimals at most, so six keep every real difference and drop the noise.
  const left = Number((1 - variable - plan.margin).toFixed(6));
  if (left <= 0)
    return { ok: false, failure: variable && plan.margin < 1 ? "sharesTooHigh" : "marginTooHigh" };
  return {
    ok: true,
    rates: {
      billableDays: days,
      costs: total(plan.costs),
      threshold: ceilTo(2, fixed / (1 - variable) / days),
      target: ceilTo(0, fixed / left / days),
    },
  };
}

export interface Scenario {
  occupancy: number;
  days: number;
  turnover: number;
  outcome: Outcome;
}

export interface Outcome {
  /** Monthly income really earned, contributions paid. Negative when expenses are not covered. */
  monthly: number;
  /** Yearly income above the target, or missing when negative, in whole units rounded down. */
  gap: number;
  reached: boolean;
}

/** Compare a yearly income with the target. The only place that decides whether it is reached. */
export function outcome(plan: Plan, turnover: number): Outcome {
  const income = incomeFrom(plan, turnover);
  // Amounts have cents and days tenths: anything smaller is noise. Rounding down keeps a shortfall visible.
  const gap = Number((income - plan.income).toFixed(4));
  const monthly = Math.floor(Number(((income / 12) * 100).toFixed(4))) / 100;
  const reached = gap >= 0;
  return {
    monthly: reached ? Math.max(monthly, plan.income / 12) : monthly,
    gap: Math.floor(gap) + 0,
    reached,
  };
}

/** Income left by a turnover: the whole of it goes to expenses, contributions, then to you. */
export function incomeFrom(plan: Plan, turnover: number) {
  const { basis, share } = plan.contributions;
  if (basis === "turnover") return turnover * (1 - share) - total(plan.costs);
  const profit = turnover - total(plan.costs);
  // No contributions on a loss.
  return profit > 0 ? profit / (1 + share) : profit;
}

export const occupancies = [0.5, 0.6, 0.7, 0.8, 0.9, 1];

export function scenarios(plan: Plan, dayRate: number): Scenario[] {
  return occupancies.map((occupancy) => {
    const days = billableDays(plan.calendar) * occupancy;
    const turnover = days * dayRate;
    return { occupancy, days, turnover, outcome: outcome(plan, turnover) };
  });
}

function normalize(name: string) {
  return name
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}+#]+/gu, " ")
    .trim();
}

/** Names used by several paid cost lines: the same expense is probably entered twice. */
export function repeatedCosts(lines: readonly { name: string; amount: number }[]) {
  const seen = new Map<string, number>();
  for (const line of lines) {
    const key = normalize(line.name);
    if (key && line.amount > 0) seen.set(key, (seen.get(key) ?? 0) + 1);
  }
  return lines
    .filter((line, index) => {
      const key = normalize(line.name);
      const first = lines.findIndex((other) => normalize(other.name) === key);
      return index === first && (seen.get(key) ?? 0) > 1;
    })
    .map((line) => line.name.trim());
}
