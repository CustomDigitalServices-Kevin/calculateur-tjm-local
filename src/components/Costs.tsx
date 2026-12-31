import { useRef } from "react";
import type { Currency } from "../core/currency";
import { parseNumber, ranges } from "../core/input";
import { repeatedCosts } from "../core/rate";
import type { fr } from "../i18n/fr";
import { useLocale } from "../i18n/context";
import { Choice } from "./Choice";
import { NumberField } from "./NumberField";

export interface CostInput {
  id: number;
  /** An example key follows the interface language until the user renames the line. */
  name: { example: keyof typeof fr.examples } | { text: string };
  amount: string;
  period: "month" | "year";
}

const MAX_COSTS = 30;

interface Props {
  costs: CostInput[];
  currency: Currency;
  setCosts: (costs: CostInput[]) => void;
}

export function Costs({ costs, currency, setCosts }: Props) {
  const { t, language } = useLocale();
  const addButton = useRef<HTMLButtonElement>(null);
  const nameOf = ({ name }: CostInput) => ("text" in name ? name.text : t.examples[name.example]);
  const repeated = repeatedCosts(
    costs.map((cost) => ({
      name: nameOf(cost),
      amount: parseNumber(cost.amount, ranges.amount, language) ?? 0,
    })),
  );
  function update(id: number, change: Partial<CostInput>) {
    setCosts(costs.map((cost) => (cost.id === id ? { ...cost, ...change } : cost)));
  }
  const full = costs.length >= MAX_COSTS;
  function add() {
    if (full) return;
    const id = Math.max(0, ...costs.map((cost) => cost.id)) + 1;
    setCosts([...costs, { id, name: { text: "" }, amount: "0", period: "month" }]);
  }
  return (
    <section aria-labelledby="costs">
      <h2 id="costs">
        <span className="step" aria-hidden="true">
          3
        </span>
        {t.costs}
      </h2>
      <p>{t.costsHint}</p>
      {costs.map((cost, index) => {
        const suffix = "-" + String(index + 1);
        const line = t.line.replace("{n}", String(index + 1));
        return (
          <fieldset key={cost.id} className="cost">
            <legend className="sr">{line}</legend>
            <label>
              {t.costName}
              <input
                data-testid={"cost-name" + suffix}
                value={nameOf(cost)}
                maxLength={60}
                onChange={(event) => {
                  update(cost.id, { name: { text: event.target.value } });
                }}
              />
            </label>
            <NumberField
              kind="amount"
              label={t.costAmount + " (" + currency + ")"}
              value={cost.amount}
              testId={"cost-amount" + suffix}
              change={(amount) => {
                update(cost.id, { amount });
              }}
            />
            <Choice
              label={t.period}
              value={cost.period}
              options={[
                { value: "month", label: t.periods.month },
                { value: "year", label: t.periods.year },
              ]}
              testId={"cost-period" + suffix}
              change={(period) => {
                update(cost.id, { period });
              }}
            />
            <button
              data-testid={"cost-remove" + suffix}
              onClick={(event) => {
                // The next line moves under the pointer: a double click must not remove it too.
                if (event.detail > 1) return;
                setCosts(costs.filter((item) => item.id !== cost.id));
                // The clicked button goes away with its line.
                addButton.current?.focus();
              }}
            >
              {t.remove.replace("{name}", () => nameOf(cost).trim() || line)}
            </button>
          </fieldset>
        );
      })}
      <button
        ref={addButton}
        data-testid="cost-add"
        aria-disabled={full}
        onClick={add}
        onKeyDown={(event) => {
          // A key still held down after a removal would add lines.
          if (event.repeat) event.preventDefault();
        }}
      >
        {t.add}
      </button>
      <div role="status">
        {full && <p data-testid="full">{t.full.replace("{max}", String(MAX_COSTS))}</p>}
        {repeated.length > 0 && (
          <p className="warning" data-testid="repeated">
            {t.repeated.replace("{names}", () => repeated.join(", "))}
          </p>
        )}
      </div>
    </section>
  );
}
