import type { ContributionCalendar } from "@/lib/github";
import { formatNumber } from "@/lib/utils";
import { ScrollToEnd } from "./scroll-to-end";

const LEVEL_CLASS = [
  "bg-white/[0.04]",
  "bg-accent/25",
  "bg-accent/45",
  "bg-accent/70",
  "bg-accent",
] as const;

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function ContributionGraph({ calendar, profileUrl }: { calendar: ContributionCalendar; profileUrl: string }) {
  // Month labels: put a label above the first week that starts a new month
  const monthLabels: Array<{ index: number; label: string }> = [];
  let lastMonth = -1;
  calendar.weeks.forEach((week, i) => {
    const month = Number(week[0]?.date.slice(5, 7)) - 1;
    if (month !== lastMonth) {
      // Drop the previous label if it would collide (partial first month)
      const prev = monthLabels[monthLabels.length - 1];
      if (prev && i - prev.index < 3) monthLabels.pop();
      monthLabels.push({ index: i, label: MONTHS[month] });
      lastMonth = month;
    }
  });

  return (
    <figure className="min-w-0">
      <figcaption className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <span className="text-sm text-muted">
          {calendar.total !== null ? (
            <>
              <span className="font-medium text-fg">{formatNumber(calendar.total)}</span> contributions in the last year
            </>
          ) : (
            "Contributions in the last year"
          )}
        </span>
        <a href={profileUrl} target="_blank" rel="noopener noreferrer" className="font-mono text-xs text-subtle hover:text-fg">
          via GitHub ↗
        </a>
      </figcaption>

      <ScrollToEnd className="overflow-x-auto pb-2 [scrollbar-width:thin]" tabIndex={0} aria-label="Contribution graph, scrollable">
        <div className="inline-block">
          <div className="relative mb-1.5 h-3 text-[10px] text-subtle" aria-hidden="true">
            {monthLabels.map((m) => (
              <span key={`${m.index}-${m.label}`} className="absolute" style={{ left: m.index * 14 }}>
                {m.label}
              </span>
            ))}
          </div>
          <div className="flex gap-[3px]" role="img" aria-label={`GitHub contribution calendar${calendar.total !== null ? `: ${calendar.total} contributions in the last year` : ""}`}>
            {calendar.weeks.map((week, wi) => (
              <div key={wi} className="flex flex-col gap-[3px]" style={wi === 0 ? { justifyContent: "flex-end" } : undefined}>
                {week.map((day) => (
                  <span
                    key={day.date}
                    className={`h-[11px] w-[11px] rounded-[3px] ${LEVEL_CLASS[day.level]} transition-transform hover:scale-125`}
                    title={day.count !== null ? `${day.count} contribution${day.count === 1 ? "" : "s"} on ${day.date}` : day.date}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </ScrollToEnd>

      <div className="mt-3 flex items-center justify-end gap-1.5 text-[10px] text-subtle" aria-hidden="true">
        Less
        {LEVEL_CLASS.map((c) => (
          <span key={c} className={`h-[10px] w-[10px] rounded-[3px] ${c}`} />
        ))}
        More
      </div>
    </figure>
  );
}
