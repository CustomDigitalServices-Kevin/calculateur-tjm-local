import { type Currency, formatMoney, localeOf } from "../core/currency";
import { useLocale } from "../i18n/context";

export function useFormats(currency: Currency) {
  const { language } = useLocale();
  const number = (options: Intl.NumberFormatOptions) =>
    new Intl.NumberFormat(localeOf(language), { maximumFractionDigits: 1, ...options });
  return {
    money: (value: number, digits = 0) => formatMoney(value, digits, currency, language),
    percent: (value: number, digits = 1) =>
      number({ style: "percent", maximumFractionDigits: digits }).format(value),
    days: (value: number) => number({}).format(value),
  };
}

export type Formats = ReturnType<typeof useFormats>;
