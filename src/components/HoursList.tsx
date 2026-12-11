import type { OpeningHours } from "@/content/types";
import { formatPeriod } from "@/lib/format";

/** Day-by-day opening hours. There is no "open now" badge, so the page stays static. */
export function HoursList({ hours }: { hours: OpeningHours[] }) {
  return (
    <dl className="divide-y divide-border">
      {hours.map(({ day, periods }) => (
        <div
          key={day}
          className="flex flex-wrap justify-between gap-x-6 gap-y-1 py-3"
        >
          <dt className="font-semibold">{day}</dt>
          <dd className="text-right tabular-nums text-muted-foreground">
            {periods.length === 0 ? (
              "Closed"
            ) : (
              <ul>
                {periods.map((period) => (
                  <li key={period.opens}>
                    {period.label ? `${period.label}: ` : ""}
                    {formatPeriod(period)}
                  </li>
                ))}
              </ul>
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
