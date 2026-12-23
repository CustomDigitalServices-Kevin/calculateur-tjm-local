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
  setCosts: (costs: CostInput[]) => void;
}

export function Costs({ costs, setCosts }: Props) {
  const { t, language } = useLocale();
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
  function add() {
    const id = Math.max(0, ...costs.map((cost) => cost.id)) + 1;
    setCosts([...costs, { id, name: { text: "" }, amount: "0", period: "month" }]);
  }
  return (
    <section aria-labelledby="costs">
      <h2 id="costs">
        <span className="step">3</span>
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
              label={t.costAmount}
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
              onClick={() => {
                setCosts(costs.filter((item) => item.id !== cost.id));
              }}
            >
              {t.remove.replace("{name}", nameOf(cost) || line)}
            </button>
          </fieldset>
        );
      })}
      <button data-testid="cost-add" disabled={costs.length >= MAX_COSTS} onClick={add}>
        {t.add}
      </button>
      <div role="status">
        {repeated.length > 0 && (
          <p className="warning" data-testid="repeated">
            {t.repeated.replace("{names}", repeated.join(", "))}
          </p>
        )}
      </div>
    </section>
  );
}
