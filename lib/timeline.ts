import type { CareerEntry } from "@/lib/career-data";

const MIN_BAR_WIDTH_PCT = 1.4;

function monthIndex(yearMonth: string): number {
  const [year, month] = yearMonth.split("-").map(Number);
  return year * 12 + (month - 1);
}

export function timelineGeometry(entries: readonly CareerEntry[]): {
  ticks: { year: number; leftPct: number }[];
  bars: { leftPct: number; widthPct: number }[];
} {
  const starts = entries.map((e) => monthIndex(e.start));
  const ends = entries.map((e) => monthIndex(e.end ?? e.start));
  const axisStart = Math.min(...starts);
  const axisEnd = Math.max(...ends);
  const span = axisEnd - axisStart;
  const pct = (months: number) => (months / span) * 100;

  const ticks: { year: number; leftPct: number }[] = [];
  for (let year = Math.floor(axisStart / 12) + 1; year * 12 < axisEnd; year++) {
    ticks.push({ year, leftPct: pct(year * 12 - axisStart) });
  }

  const bars = entries.map((_, i) => ({
    leftPct: pct(starts[i] - axisStart),
    widthPct: Math.max(pct(ends[i] - starts[i]), MIN_BAR_WIDTH_PCT),
  }));

  return { ticks, bars };
}
