const DAY = 86_400_000;

/** Easter Sunday in the Gregorian calendar (anonymous algorithm), as a UTC time. */
export function easter(year: number) {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const century = b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3);
  const h = (19 * a + century + 15) % 30;
  const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - (c % 4)) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const n = h + l - 7 * m + 114;
  return Date.UTC(year, Math.floor(n / 31) - 1, (n % 31) + 1);
}

const isWeekday = (time: number) => new Date(time).getUTCDay() % 6 !== 0;

/** Days from Monday to Friday, and the French public holidays that fall on them. */
export function frenchYear(year: number) {
  const fixed = ["01-01", "05-01", "05-08", "07-14", "08-15", "11-01", "11-11", "12-25"];
  const sunday = easter(year);
  // Easter Monday, Ascension Day and Whit Monday. Two holidays can share a day: count it once.
  const holidays = new Set([
    ...fixed.map((day) => Date.parse(String(year) + "-" + day)),
    ...[1, 39, 50].map((offset) => sunday + offset * DAY),
  ]);
  let weekdays = 0;
  for (let day = Date.UTC(year, 0, 1); day < Date.UTC(year + 1, 0, 1); day += DAY) {
    if (isWeekday(day)) weekdays += 1;
  }
  return { weekdays, holidays: [...holidays].filter(isWeekday).length };
}
