import { billableDays, type Calendar } from "../core/rate";
import { frenchYear } from "../core/year";
import { useLocale } from "../i18n/context";
import { type PlanInput, readCalendar } from "../ui/plan";
import { Choice } from "./Choice";
import { NumberField } from "./NumberField";

export interface Panel {
  input: PlanInput;
  update: (change: Partial<PlanInput>) => void;
}

const dayFields = [
  "weekdays",
  "holidays",
  "leave",
  "training",
  "prospecting",
  "admin",
  "idle",
] as const satisfies readonly (keyof Calendar)[];

export function Days({ input, update }: Panel) {
  const { t, language } = useLocale();
  const calendar = readCalendar(input.calendar, language);
  const current = new Date().getFullYear();
  const years = [current, current + 1].map((year) => ({
    value: String(year),
    label: String(year),
  }));
  return (
    <section aria-labelledby="days">
      <h2 id="days">
        <span className="step" aria-hidden="true">
          1
        </span>
        {t.days}
      </h2>
      <p>{t.daysHint}</p>
      <Choice
        label={t.year}
        value={String(input.year)}
        options={years}
        testId="year"
        change={(value) => {
          const year = Number(value);
          const { weekdays, holidays } = frenchYear(year);
          const filled = { weekdays: String(weekdays), holidays: String(holidays) };
          update({ year, calendar: { ...input.calendar, ...filled } });
        }}
      />
      <div className="fields">
        {dayFields.map((key) => (
          <NumberField
            key={key}
            kind="days"
            label={t.calendar[key]}
            value={input.calendar[key]}
            testId={key}
            change={(value) => {
              const typed = key === "weekdays" || key === "holidays";
              update({
                calendar: { ...input.calendar, [key]: value },
                year: typed ? null : input.year,
              });
            }}
          />
        ))}
      </div>
      <p className="total">
        {t.billable}{" "}
        <output data-testid="billable">
          {calendar ? billableDays(calendar).toLocaleString(language) : "..."}
        </output>
      </p>
    </section>
  );
}
