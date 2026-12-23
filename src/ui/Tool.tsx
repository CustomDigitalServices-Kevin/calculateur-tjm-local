import { useState } from "react";
import { Choice } from "../components/Choice";
import { Costs } from "../components/Costs";
import { NumberField } from "../components/NumberField";
import { Results } from "../components/Results";
import { billableDays, type Calendar, computeRates } from "../core/rate";
import { useLocale } from "../i18n/context";
import { example, type PlanInput, readCalendar, readPlan } from "./plan";
import "./tool.css";

interface Panel {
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

function Days({ input, update }: Panel) {
  const { t, language } = useLocale();
  const calendar = readCalendar(input.calendar, language);
  return (
    <section aria-labelledby="days">
      <h2 id="days">
        <span className="step">1</span>
        {t.days}
      </h2>
      <p>{t.daysHint}</p>
      <div className="fields">
        {dayFields.map((key) => (
          <NumberField
            key={key}
            kind="days"
            label={t.calendar[key]}
            value={input.calendar[key]}
            testId={key}
            change={(value) => {
              update({ calendar: { ...input.calendar, [key]: value } });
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

function Money({ input, update }: Panel) {
  const { t } = useLocale();
  return (
    <section aria-labelledby="money">
      <h2 id="money">
        <span className="step">2</span>
        {t.money}
      </h2>
      <div className="fields">
        <NumberField
          kind="amount"
          label={t.income}
          value={input.income}
          testId="income"
          change={(income) => {
            update({ income });
          }}
        />
        <NumberField
          kind="percent"
          label={t.contributions}
          value={input.share}
          testId="share"
          change={(share) => {
            update({ share });
          }}
        />
        <Choice
          label={t.basis}
          value={input.basis}
          options={[
            { value: "income", label: t.bases.income },
            { value: "turnover", label: t.bases.turnover },
          ]}
          testId="basis"
          change={(basis) => {
            update({ basis });
          }}
        />
        <NumberField
          kind="percent"
          label={t.margin}
          value={input.margin}
          testId="margin"
          change={(margin) => {
            update({ margin });
          }}
        />
      </div>
      <p>{t.contributionsHint}</p>
    </section>
  );
}

export function Tool() {
  const { t, language } = useLocale();
  const [input, setInput] = useState(example);
  function update(change: Partial<PlanInput>) {
    setInput((current) => ({ ...current, ...change }));
  }
  const plan = readPlan(input, language);
  const result = plan && computeRates(plan);
  return (
    <>
      <Days input={input} update={update} />
      <Money input={input} update={update} />
      <Costs
        costs={input.costs}
        setCosts={(costs) => {
          update({ costs });
        }}
      />
      {plan && result?.ok ? (
        <Results plan={plan} rates={result.rates} />
      ) : (
        <p role="alert" className="warning" data-testid="failure">
          {t.failures[result && !result.ok ? result.failure : "incomplete"]}
        </p>
      )}
    </>
  );
}
