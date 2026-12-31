import type { Language } from "../i18n/language";

export const currencies = ["EUR", "USD", "GBP", "CAD", "CHF"] as const;
export type Currency = (typeof currencies)[number];

export const localeOf = (language: Language) => (language === "fr" ? "fr-FR" : "en-US");

export function formatMoney(value: number, digits: number, currency: Currency, language: Language) {
  return new Intl.NumberFormat(localeOf(language), {
    style: "currency",
    currency,
    maximumFractionDigits: digits,
    minimumFractionDigits: digits,
  }).format(value);
}
