import type { Language } from "../i18n/language";

export interface Range {
  min: number;
  max: number;
  decimals: number;
}

export const ranges = {
  days: { min: 0, max: 366, decimals: 1 },
  amount: { min: 0, max: 10_000_000, decimals: 2 },
  percent: { min: 0, max: 100, decimals: 2 },
} satisfies Record<string, Range>;

/**
 * Read a typed number, with a decimal comma or point. Null when it is not usable.
 * In English, commas followed by three digits separate thousands: 3,500 or 3,500.50.
 */
export function parseNumber(text: string, range: Range, language: Language) {
  const spaceless = text.replace(/[ \u00a0\u2009\u202f]/g, "");
  // Swiss thousands: 3'500 or 3\u2019500.50.
  const swiss = /^[1-9]\d{0,2}(?:['\u2019]\d{3})+(?:[.,]\d+)?$/.test(spaceless);
  const typed = swiss ? spaceless.replace(/['\u2019]/g, "") : spaceless;
  const thousands =
    !swiss && language === "en" && /^[1-9]\d{0,2}(?:,\d{3})+(?:\.\d+)?$/.test(typed);
  const compact = thousands ? typed.replaceAll(",", "") : typed.replace(",", ".");
  const match = /^\d+(?:\.(\d+))?$/.exec(compact);
  if (!match || (match[1]?.length ?? 0) > range.decimals) return null;
  const value = Number(compact);
  return value >= range.min && value <= range.max ? value : null;
}
