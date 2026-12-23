import { type Plan, type Rates, scenarios } from "../core/rate";
import { useLocale } from "../i18n/context";

function useFormats() {
  const { language } = useLocale();
  const locale = language === "fr" ? "fr-FR" : "en-US";
  const money = (value: number, digits: number) =>
    new Intl.NumberFormat(locale, {
      style: "currency",
      currency: "EUR",
      maximumFractionDigits: digits,
      minimumFractionDigits: digits,
    }).format(value);
  const percent = (value: number) =>
    new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: 1 }).format(value);
  const days = (value: number) =>
    new Intl.NumberFormat(locale, { maximumFractionDigits: 1 }).format(value);
  return { money, percent, days };
}

function Occupancy({ plan, rates }: { plan: Plan; rates: Rates }) {
  const { t } = useLocale();
  const { money, percent, days } = useFormats();
  return (
    <section aria-labelledby="occupancy">
      <h2 id="occupancy">{t.occupancy}</h2>
      <p>{t.occupancyHint}</p>
      <table className="cards">
        <caption className="sr">{t.occupancy}</caption>
        <thead>
          <tr>
            <th scope="col">{t.columns.occupancy}</th>
            <th scope="col">{t.columns.days}</th>
            <th scope="col">{t.columns.turnover}</th>
            <th scope="col">{t.columns.margin}</th>
            <th scope="col">{t.columns.verdict}</th>
          </tr>
        </thead>
        <tbody data-testid="scenarios">
          {scenarios(plan, rates.target).map((row) => {
            // Half a cent of rounding noise is not a missed target.
            const reached = row.margin > -0.005;
            return (
              <tr key={row.occupancy} className={reached ? "" : "short"}>
                <th scope="row">{percent(row.occupancy)}</th>
                <td data-label={t.columns.days}>{days(row.days)}</td>
                <td data-label={t.columns.turnover}>{money(row.turnover, 0)}</td>
                <td data-label={t.columns.margin}>
                  {money(row.margin, 0)} ({percent(row.marginShare)})
                </td>
                <td data-label={t.columns.verdict}>{reached ? t.reached : t.missed}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </section>
  );
}

export function Results({ plan, rates }: { plan: Plan; rates: Rates }) {
  const { t } = useLocale();
  const { money } = useFormats();
  return (
    <>
      <section aria-labelledby="result" className="result">
        <h2 id="result">{t.result}</h2>
        <dl className="figures">
          <div>
            <dt>{t.target}</dt>
            <dd className="big" data-testid="target">
              {money(rates.target, 0)}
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
            <dd data-testid="yearly-costs">{money(rates.costs, 0)}</dd>
          </div>
        </dl>
      </section>
      <Occupancy plan={plan} rates={rates} />
    </>
  );
}
