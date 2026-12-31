import type { CostInput } from "../components/Costs";
import type { Currency } from "../core/currency";
import { parseNumber, ranges } from "../core/input";
import type { Basis, Calendar, Plan } from "../core/rate";
import { frenchYear } from "../core/year";
import type { Language } from "../i18n/language";

export type CalendarInput = Record<keyof Calendar, string>;

export interface PlanInput {
  calendar: CalendarInput;
  income: string;
  share: string;
  basis: Basis;
  margin: string;
  costs: CostInput[];
  currency: Currency;
  /** Year used to fill the weekdays and holidays, null once they are typed. */
  year: number | null;
  /** Day rate to try, empty for the computed one. */
  rate: string;
}

const firstExample: PlanInput = {
  calendar: {
    weekdays: "261",
    holidays: "9",
    leave: "25",
    training: "5",
    prospecting: "12",
    admin: "10",
    idle: "20",
  },
  income: "3500",
  share: "45",
  basis: "income",
  margin: "10",
  costs: [
    { id: 1, name: { example: "hardware" }, amount: "1200", period: "year" },
    { id: 2, name: { example: "ai" }, amount: "60", period: "month" },
    { id: 3, name: { example: "insurance" }, amount: "50", period: "month" },
    { id: 4, name: { example: "accounting" }, amount: "120", period: "month" },
  ],
  currency: "EUR",
  year: null,
  rate: "",
};

/** The example starts on the weekdays and holidays of the current year. */
export function exampleFor(year: number): PlanInput {
  const { weekdays, holidays } = frenchYear(year);
  const filled = { weekdays: String(weekdays), holidays: String(holidays) };
  return { ...firstExample, year, calendar: { ...firstExample.calendar, ...filled } };
}

export function readCalendar(input: CalendarInput, language: Language): Calendar | null {
  const day = (key: keyof Calendar) => parseNumber(input[key], ranges.days, language);
  const [weekdays, holidays, leave] = [day("weekdays"), day("holidays"), day("leave")];
  const [training, prospecting] = [day("training"), day("prospecting")];
  const [admin, idle] = [day("admin"), day("idle")];
  if (weekdays === null || holidays === null || leave === null || training === null) return null;
  if (prospecting === null || admin === null || idle === null) return null;
  return { weekdays, holidays, leave, training, prospecting, admin, idle };
}

/** Null as soon as one field is unusable: a partial rate would be wrong without saying so. */
export function readPlan(input: PlanInput, language: Language): Plan | null {
  const calendar = readCalendar(input.calendar, language);
  const income = parseNumber(input.income, ranges.amount, language);
  const share = parseNumber(input.share, ranges.percent, language);
  const margin = parseNumber(input.margin, ranges.percent, language);
  if (!calendar || income === null || share === null || margin === null) return null;
  const costs: number[] = [];
  for (const cost of input.costs) {
    const amount = parseNumber(cost.amount, ranges.amount, language);
    if (amount === null) return null;
    costs.push(cost.period === "month" ? amount * 12 : amount);
  }
  return {
    calendar,
    income: income * 12,
    costs,
    contributions: { basis: input.basis, share: share / 100 },
    margin: margin / 100,
  };
}
