import type { fr } from "./fr";
import type { Dictionary } from "./language";

export const en: Dictionary<typeof fr> = {
  title: "Freelance day rate calculator",
  tagline: "Set your day rate from your target income and the days you can really bill.",
  privacy:
    "Your figures stay in this browser and disappear when you close the tab. Only the interface language is stored.",
  marks:
    "Independent tool by Custom Digital Services. Estimate before VAT, not accounting, tax or social security advice.",
  days: "Billable days",
  daysHint: "Everything is in days per year. The values shown are an example to replace.",
  year: "Fill in the weekdays and French public holidays of",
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
  income: "Target income per month, before income tax",
  currency: "Currency",
  contributions: "Contribution rate",
  basis: "Contributions based on",
  bases: { turnover: "Turnover", income: "Target income" },
  basisShort: { turnover: "on turnover", income: "on the target income" },
  contributionsHint:
    "In the French micro-entreprise scheme, contributions are based on turnover, which is also capped. For other businesses, start from the income. The rate depends on your status and the year. Use the one from your authority or accountant, the tool suggests no official rate.",
  margin: "Safety margin, as a share of the rate",
  costs: "Business expenses",
  costsHint: "Enter each expense once, and never the contributions, already covered by the rate.",
  costName: "Expense",
  costAmount: "Amount",
  period: "Frequency",
  periods: { month: "Per month", year: "Per year" },
  add: "Add an expense",
  full: "You have reached the limit of {max} expenses. Group some or remove one to continue.",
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
  targetHint: "Threshold plus safety margin, rounded up to a whole amount.",
  yearlyCosts: "Expenses per year",
  own: {
    heading: "What about your own rate?",
    hint: "Enter the day rate you charge or the one a client offers. The next table uses it too. Leave it empty to keep the target rate.",
    rate: "Day rate to try",
    above:
      "If every billable day is sold, you keep {income} per month. The target income of {goal} is reached.",
    below:
      "If every billable day is sold, you keep {income} per month. The target income of {goal} is not reached.",
  },
  share: {
    heading: "Summary",
    button: "Copy the summary",
    title: "Freelance day rate, before VAT (estimate)",
    colon: ": ",
    own: "Income per month with a day rate of {rate}",
  },
  occupancy: "What if some days are not sold?",
  occupancyHint:
    "For a rate of {rate}. Occupancy is the share of your billable days that you really sell. The income is what you keep once expenses and contributions are paid; the net margin is what this income adds to the target income over the year, or what is missing.",
  columns: {
    occupancy: "Occupancy",
    days: "Days sold",
    turnover: "Turnover",
    income: "Income per month",
    margin: "Net margin per year",
    verdict: "Target income",
  },
  reached: "Reached",
  missed: "Not reached",
  failures: {
    noBillableDay:
      "No billable day: absences and unsold time use up all the days of the year. Reduce them to compute a rate.",
    sharesTooHigh:
      "Contributions and margin absorb the whole turnover. Lower one of the two rates.",
    marginTooHigh: "The safety margin absorbs the whole rate. Choose a margin below 100%.",
    incomplete: "Correct the highlighted fields to compute your rate.",
  },
  invalid: {
    days: "Enter a number of days between 0 and 366 with at most one decimal.",
    amount: "Enter an amount between 0 and 10,000,000 with at most two decimals.",
    percent: "Enter a percentage between 0 and 100 with at most two decimals.",
  },
};
