import { currencies } from "../core/currency";
import { useLocale } from "../i18n/context";
import { Choice } from "./Choice";
import type { Panel } from "./Days";
import { NumberField } from "./NumberField";

export function Money({ input, update }: Panel) {
  const { t } = useLocale();
  return (
    <section aria-labelledby="money">
      <h2 id="money">
        <span className="step" aria-hidden="true">
          2
        </span>
        {t.money}
      </h2>
      <div className="fields">
        <label>
          {t.currency}
          <select
            data-testid="currency"
            value={input.currency}
            onChange={(event) => {
              const currency = currencies.find((code) => code === event.target.value);
              if (currency) update({ currency });
            }}
          >
            {currencies.map((code) => (
              <option key={code}>{code}</option>
            ))}
          </select>
        </label>
        <NumberField
          kind="amount"
          label={t.income + " (" + input.currency + ")"}
          value={input.income}
          testId="income"
          change={(income) => {
            update({ income });
          }}
        />
        <NumberField
          kind="percent"
          label={t.contributions + " (%)"}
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
          label={t.margin + " (%)"}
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
