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

/** Read a typed number, with a decimal comma or point. Null when it is not usable. */
export function parseNumber(text: string, range: Range) {
  const compact = text.replace(/[ \u00a0\u202f]/g, "").replace(",", ".");
  const match = /^\d+(?:\.(\d+))?$/.exec(compact);
  if (!match || (match[1]?.length ?? 0) > range.decimals) return null;
  const value = Number(compact);
  return value >= range.min && value <= range.max ? value : null;
}
