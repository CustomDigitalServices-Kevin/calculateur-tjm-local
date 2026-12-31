import { type Currency, formatMoney, localeOf } from "../core/currency";
import { useLocale } from "../i18n/context";

export function useFormats(currency: Currency) {
  const { language } = useLocale();
  const number = (options: Intl.NumberFormatOptions) =>
    new Intl.NumberFormat(localeOf(language), { maximumFractionDigits: 1, ...options });
  return {
    money: (value: number, digits = 0) => formatMoney(value, digits, currency, language),
    /** Cents only when there are some. */
    exact: (value: number) =>
      formatMoney(value, Number.isInteger(Number(value.toFixed(2))) ? 0 : 2, currency, language),
    percent: (value: number, digits = 1) =>
      number({ style: "percent", maximumFractionDigits: digits }).format(value),
    days: (value: number) => number({}).format(value),
  };
}

export type Formats = ReturnType<typeof useFormats>;
