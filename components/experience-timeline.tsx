import {
  CAREER_HIGHLIGHT,
  type CareerEntry,
  type CareerKind,
} from "@/lib/career-data";
import { timelineGeometry } from "@/lib/timeline";
import { cn } from "@/lib/utils";

const KIND_LABEL: Record<CareerKind, string> = {
  work: "Work",
  education: "Education",
  award: "Award",
};

const BAR_FILL: Record<CareerKind, string> = {
  work: "bg-sulfur",
  education: "bg-muted",
  award: "bg-foreground",
};

export function ExperienceTimeline({
  entries,
}: {
  entries: readonly CareerEntry[];
}) {
  const { ticks, bars } = timelineGeometry(entries);

  return (
    <div>
      <div className="grid pt-4 lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-7">
        <div className="hidden lg:block" />
        <div aria-hidden="true" className="relative h-5">
          {ticks.map((tick) => (
            <span
              key={tick.year}
              className="absolute top-0 font-mono text-xs text-muted-foreground"
              style={{ left: `${tick.leftPct}%` }}
            >
              {tick.year}
            </span>
          ))}
        </div>
      </div>

      <ol>
        {entries.map((entry, i) => (
          <li
            key={`${entry.org}-${entry.start}`}
            className="grid gap-3 border-b border-border py-5 lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-7"
          >
            <div>
              <p className="type-label text-muted-foreground">
                {KIND_LABEL[entry.kind]}
              </p>
              <h3 className="type-display mt-1.5 text-[28px] leading-none tracking-[-0.02em]">
                {entry.title}
              </h3>
              <p className="mt-1.5 text-[15px] text-muted-foreground">
                {entry.org}
              </p>
            </div>
            <div>
              <div aria-hidden="true" className="relative h-[30px]">
                {ticks.map((tick) => (
                  <span
                    key={tick.year}
                    className="absolute inset-y-0 w-px bg-border"
                    style={{ left: `${tick.leftPct}%` }}
                  />
                ))}
                <span
                  className={cn(
                    "absolute inset-y-[3px] rounded-xs border-[1.5px] border-foreground",
                    BAR_FILL[entry.kind],
                  )}
                  style={{
                    left: `${bars[i].leftPct}%`,
                    width: `${bars[i].widthPct}%`,
                  }}
                />
              </div>
              <p className="mt-2.5 font-mono text-xs text-muted-foreground">
                {entry.periodLabel}
              </p>
              <p className="mt-2 max-w-[640px] text-base text-pretty">
                {entry.description}
              </p>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-8 flex flex-wrap items-baseline gap-7">
        <span className="type-display text-6xl leading-none lg:text-7xl">
          {CAREER_HIGHLIGHT.value}
        </span>
        <span className="max-w-[420px] text-base">{CAREER_HIGHLIGHT.text}</span>
      </div>
    </div>
  );
}
