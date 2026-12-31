import { type Plan, scenarios } from "../core/rate";
import { useLocale } from "../i18n/context";
import type { Formats } from "../ui/useFormats";

interface Props {
  plan: Plan;
  /** The rate to try, or the computed target. */
  dayRate: number;
  formats: Formats;
}

export function Occupancy({ plan, dayRate, formats }: Props) {
  const { t } = useLocale();
  const { money, exact, percent, days } = formats;
  return (
    <section aria-labelledby="occupancy" className="occupancy">
      <h2 id="occupancy">{t.occupancy}</h2>
      <p>{t.occupancyHint.replace("{rate}", () => exact(dayRate))}</p>
      {/* Explicit roles: some screen readers forget them once the rows are shown as cards. */}
      <table role="table" className="cards">
        <caption className="sr">{t.occupancy}</caption>
        <thead role="rowgroup">
          <tr role="row">
            <th role="columnheader" scope="col">
              {t.columns.occupancy}
            </th>
            <th role="columnheader" scope="col">
              {t.columns.days}
            </th>
            <th role="columnheader" scope="col">
              {t.columns.turnover}
            </th>
            <th role="columnheader" scope="col">
              {t.columns.income}
            </th>
            <th role="columnheader" scope="col">
              {t.columns.margin}
            </th>
            <th role="columnheader" scope="col">
              {t.columns.verdict}
            </th>
          </tr>
        </thead>
        <tbody role="rowgroup" data-testid="scenarios">
          {scenarios(plan, dayRate).map((row) => {
            const { monthly, gap, reached } = row.outcome;
            return (
              <tr role="row" key={row.occupancy} className={reached ? "" : "short"}>
                <th role="rowheader" scope="row">
                  {percent(row.occupancy)}
                </th>
                <td role="cell" data-label={t.columns.days}>
                  {days(row.days)}
                </td>
                <td role="cell" data-label={t.columns.turnover}>
                  {money(row.turnover)}
                </td>
                <td role="cell" data-label={t.columns.income}>
                  {money(Math.floor(monthly))}
                </td>
                <td role="cell" data-label={t.columns.margin}>
                  {money(gap)}
                </td>
                <td role="cell" data-label={t.columns.verdict}>
                  {reached ? t.reached : t.missed}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </section>
  );
}
