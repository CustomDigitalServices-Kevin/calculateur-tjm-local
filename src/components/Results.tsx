import type { Currency } from "../core/currency";
import { parseNumber, ranges } from "../core/input";
import { incomeFrom, type Plan, type Rates } from "../core/rate";
import { useLocale } from "../i18n/context";
import { CopyButton } from "../ui/CopyButton";
import { type Formats, useFormats } from "../ui/useFormats";
import { NumberField } from "./NumberField";
import { Occupancy } from "./Occupancy";

interface Props {
  plan: Plan;
  rates: Rates;
  currency: Currency;
  /** Typed day rate to try, possibly empty. */
  tried: string;
  tryRate: (rate: string) => void;
}

function Figures({ rates, formats }: { rates: Rates; formats: Formats }) {
  const { t } = useLocale();
  const { money } = formats;
  return (
    <section aria-labelledby="result" className="result">
      <h2 id="result">{t.result}</h2>
      <dl className="figures">
        <div>
          <dt>{t.target}</dt>
          <dd className="big" data-testid="target">
            {money(rates.target)}
          </dd>
          <dd className="note">{t.targetHint}</dd>
        </div>
        <div>
          <dt>{t.threshold}</dt>
          <dd className="big" data-testid="threshold">
            {money(rates.threshold, 2)}
          </dd>
          <dd className="note">{t.thresholdHint}</dd>
        </div>
        <div>
          <dt>{t.yearlyCosts}</dt>
          <dd data-testid="yearly-costs">{money(rates.costs)}</dd>
        </div>
      </dl>
    </section>
  );
}

function Summary({ lines }: { lines: string[] }) {
  const { t } = useLocale();
  const text = lines.join("\n");
  return (
    <section aria-labelledby="summary">
      <h2 id="summary">{t.share.heading}</h2>
      <pre className="summary" data-testid="summary">
        {text}
      </pre>
      <CopyButton text={text} testId="copy" label={t.share.button} />
    </section>
  );
}

export function Results({ plan, rates, currency, tried, tryRate }: Props) {
  const { t, language } = useLocale();
  const formats = useFormats(currency);
  const { money, percent, days } = formats;
  const own = parseNumber(tried, ranges.amount, language);
  const ownIncome = own === null ? null : incomeFrom(plan, own * rates.billableDays) / 12;
  const { basis, share } = plan.contributions;
  const lines = [
    t.share.title,
    t.target + t.share.colon + money(rates.target),
    t.threshold + t.share.colon + money(rates.threshold, 2),
    t.billable + t.share.colon + days(rates.billableDays),
    t.income + t.share.colon + money(plan.income / 12),
    t.contributions + t.share.colon + percent(share, 2) + ", " + t.basisShort[basis],
    t.yearlyCosts + t.share.colon + money(rates.costs),
    t.margin + t.share.colon + percent(plan.margin, 2),
    ...(own === null || ownIncome === null
      ? []
      : [t.share.own.replace("{rate}", () => money(own, 2)) + t.share.colon + money(ownIncome)]),
  ];
  return (
    <>
      <Figures rates={rates} formats={formats} />
      <section aria-labelledby="try">
        <h2 id="try">{t.own.heading}</h2>
        <p>{t.own.hint}</p>
        <div className="fields">
          <NumberField
            kind="amount"
            label={t.own.rate + " (" + currency + ")"}
            value={tried}
            testId="own-rate"
            optional
            change={tryRate}
          />
          {own !== null && ownIncome !== null && (
            <p role="status" data-testid="own-income" className="own">
              {t.own[own >= rates.threshold - 0.005 ? "above" : "below"]
                .replace("{income}", () => money(ownIncome))
                .replace("{goal}", () => money(plan.income / 12))}
            </p>
          )}
        </div>
      </section>
      <Occupancy plan={plan} dayRate={own ?? rates.target} formats={formats} />
      <Summary lines={lines} />
    </>
  );
}
