import type { ContributionCalendar } from "@/lib/github";
import { ScrollToEnd } from "./scroll-to-end";

const LEVEL_CLASS = ["bg-line", "bg-accent/30", "bg-accent/55", "bg-accent/80", "bg-accent"] as const;
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function ContributionGraph({ calendar }: { calendar: ContributionCalendar }) {
  // Put a month label above the first week of each month, skipping labels that would overlap.
  const monthLabels: Array<{ index: number; label: string }> = [];
  let lastMonth = -1;
  calendar.weeks.forEach((week, i) => {
    const month = Number(week[0]?.date.slice(5, 7)) - 1;
    if (month !== lastMonth) {
      const prev = monthLabels[monthLabels.length - 1];
      if (prev && i - prev.index < 3) monthLabels.pop();
      monthLabels.push({ index: i, label: MONTHS[month] });
      lastMonth = month;
    }
  });

  return (
    <figure>
      <ScrollToEnd className="overflow-x-auto pb-2" tabIndex={0} aria-label="Contribution graph, scrollable">
        <div className="inline-block">
          <div className="relative mb-1 h-3 font-mono text-[10px] text-subtle" aria-hidden="true">
            {monthLabels.map((m) => (
              <span key={`${m.index}-${m.label}`} className="absolute" style={{ left: m.index * 13 }}>
                {m.label}
              </span>
            ))}
          </div>
          <div
            className="flex gap-[3px]"
            role="img"
            aria-label={`GitHub contributions${calendar.total !== null ? `: ${calendar.total} in the last year` : ""}`}
          >
            {calendar.weeks.map((week, wi) => (
              <div key={wi} className="flex flex-col gap-[3px]" style={wi === 0 ? { justifyContent: "flex-end" } : undefined}>
                {week.map((day) => (
                  <span
                    key={day.date}
                    className={`h-[10px] w-[10px] rounded-[2px] ${LEVEL_CLASS[day.level]}`}
                    title={day.count !== null ? `${day.count} on ${day.date}` : day.date}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </ScrollToEnd>
      {calendar.total !== null && (
        <figcaption className="mt-2 font-mono text-xs text-subtle">
          {calendar.total} contributions in the last year
        </figcaption>
      )}
    </figure>
  );
}
