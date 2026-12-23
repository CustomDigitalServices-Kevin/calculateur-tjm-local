import type { fr } from "./fr";
import type { Dictionary } from "./language";

export const en: Dictionary<typeof fr> = {
  title: "Freelance day rate calculator",
  tagline: "Set your day rate from your target income and the days you can really bill.",
  privacy:
    "Your figures stay in this browser and disappear when you close the tab. Only the interface language is stored.",
  marks:
    "Independent tool by Custom Digital Services. Estimate before tax, not accounting, tax or social security advice.",
  days: "Billable days",
  daysHint: "Everything is in days per year. The values shown are an example to replace.",
  calendar: {
    weekdays: "Days from Monday to Friday",
    holidays: "Public holidays on weekdays",
    leave: "Leave",
    training: "Training and sick days",
    prospecting: "Prospecting",
    admin: "Administration",
    idle: "Periods without a contract",
  },
  billable: "Billable days per year",
  money: "Income and charges",
  income: "Target income per month, before income tax (€)",
  contributions: "Contribution rate (%)",
  basis: "Contributions based on",
  bases: { turnover: "Turnover", income: "Target income" },
  contributionsHint:
    "The rate depends on your status and the year. Use the one from your authority or accountant, the tool suggests no official rate.",
  margin: "Safety margin (% of the rate)",
  costs: "Business expenses",
  costsHint: "Enter each expense once, and never the contributions, already covered by the rate.",
  costName: "Expense",
  costAmount: "Amount (€)",
  period: "Frequency",
  periods: { month: "Per month", year: "Per year" },
  add: "Add an expense",
  remove: "Remove {name}",
  line: "Expense {n}",
  examples: {
    hardware: "Hardware",
    ai: "AI subscriptions",
    insurance: "Insurance",
    accounting: "Accounting",
  },
  repeated: "Expense possibly entered twice: {names}. The total counts every line.",
  result: "Your rate",
  threshold: "Daily threshold",
  thresholdHint: "Below it, the target income is not reached.",
  target: "Target rate",
  targetHint: "Threshold plus safety margin, rounded up to the next euro.",
  yearlyCosts: "Expenses per year",
  occupancy: "What if some days are not sold?",
  occupancyHint:
    "Margin left at the target rate once expenses, contributions and target income are paid.",
  columns: {
    occupancy: "Occupancy",
    days: "Days sold",
    turnover: "Turnover",
    margin: "Margin",
    verdict: "Target income",
  },
  reached: "Reached",
  missed: "Not reached",
  failures: {
    noBillableDay:
      "No billable day: absences and unsold time exceed the days of the year. Reduce them to compute a rate.",
    sharesTooHigh:
      "Contributions and margin absorb the whole turnover. Lower one of the two rates.",
    incomplete: "Correct the highlighted fields to compute your rate.",
  },
  invalid: {
    days: "Enter a number of days between 0 and 366 with at most one decimal.",
    amount: "Enter an amount between 0 and 10,000,000 with at most two decimals.",
    percent: "Enter a percentage between 0 and 100 with at most two decimals.",
  },
};
