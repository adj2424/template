import type { OpeningHours, OpeningPeriod, Weekday } from "@/content/types";

const priceFormat = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

/** 2800 → "$28", 1250 → "$12.50" */
export function formatPrice(cents: number): string {
  return priceFormat.format(cents / 100);
}

/** "17:00" → "5 pm", "17:30" → "5:30 pm", "12:00" → "noon" */
export function formatTime(time: string): string {
  const [h, m] = time.split(":").map(Number);
  if (h === 12 && m === 0) return "noon";
  if ((h === 0 || h === 24) && m === 0) return "midnight";
  const suffix = h >= 12 && h < 24 ? "pm" : "am";
  const hour = h % 12 === 0 ? 12 : h % 12;
  return m === 0
    ? `${hour} ${suffix}`
    : `${hour}:${String(m).padStart(2, "0")} ${suffix}`;
}

export function formatPeriod(period: OpeningPeriod): string {
  return `${formatTime(period.opens)} – ${formatTime(period.closes)}`;
}

const shortDay: Record<Weekday, string> = {
  Monday: "Mon",
  Tuesday: "Tue",
  Wednesday: "Wed",
  Thursday: "Thu",
  Friday: "Fri",
  Saturday: "Sat",
  Sunday: "Sun",
};

export type HoursSummaryRow = { days: string; hours: string };

/**
 * Groups consecutive days with identical hours:
 * Tue–Thu "5 pm – 10 pm", Mon "Closed".
 */
export function summarizeHours(hours: OpeningHours[]): HoursSummaryRow[] {
  const describe = (day: OpeningHours) =>
    day.periods.length === 0
      ? "Closed"
      : day.periods
          .map((p) =>
            p.label ? `${p.label} ${formatPeriod(p)}` : formatPeriod(p),
          )
          .join(", ");

  const rows: { first: Weekday; last: Weekday; hours: string }[] = [];
  for (const day of hours) {
    const text = describe(day);
    const previous = rows.at(-1);
    if (previous && previous.hours === text) {
      previous.last = day.day;
    } else {
      rows.push({ first: day.day, last: day.day, hours: text });
    }
  }

  return rows.map(({ first, last, hours: text }) => ({
    days:
      first === last ? shortDay[first] : `${shortDay[first]}–${shortDay[last]}`,
    hours: text,
  }));
}
