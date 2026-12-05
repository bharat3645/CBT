import * as React from "react";
import "./product-showcase.css";

/**
 * The product shown off on the landing hero and the sign-in page: a live exam window with a result card floating over it.
 * Built in markup (not a screenshot) so it stays sharp and on-palette. Sizes are in `em` from one container-relative font
 * size, so the whole scene scales as a unit. Figures come from the seeded Demo Academy Physics sectional.
 */

const options = [
  ["A", "2.45 m/s²"],
  ["B", "4.9 m/s²"],
  ["C", "8.49 m/s²"],
  ["D", "9.8 m/s²"],
] as const;

type Cell = "answered" | "not-answered" | "review" | "flagged" | "not-visited" | "current";
const cells: Cell[] = [
  "answered", "answered", "review", "not-answered", "current",
  "answered", "flagged", "answered", "not-visited", "not-visited",
  "not-visited", "not-visited", "not-visited", "not-visited", "not-visited",
];
const cellClass: Record<Cell, string> = {
  answered: "bg-exam-answered text-white",
  "not-answered": "bg-exam-not-answered text-white",
  review: "bg-exam-review text-white",
  flagged: "bg-exam-flagged text-foreground",
  "not-visited": "bg-muted text-muted-foreground",
  current: "bg-card text-foreground ring-2 ring-primary",
};

const topics: [string, number][] = [
  ["Friction", 100],
  ["Newton's laws", 67],
  ["Capacitors", 0],
];

/** Score ring: 33 of 48. */
function ScoreRing({ value, max }: { value: number; max: number }) {
  const r = 15.9;
  const c = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 36 36" className="size-[5.4em] -rotate-90" aria-hidden>
      <circle cx="18" cy="18" r={r} fill="none" stroke="var(--muted)" strokeWidth="3.4" />
      <circle cx="18" cy="18" r={r} fill="none" stroke="var(--primary)" strokeWidth="3.4" strokeLinecap="round" strokeDasharray={`${(value / max) * c} ${c}`} className="ring-draw" />
    </svg>
  );
}

export function ProductShowcase({ className = "", animated = false, compact = false }: { className?: string; animated?: boolean; compact?: boolean }) {
  const float = (n: string) => (animated ? ` drift ${n}` : "");
  return (
    <div className={`relative ${className}`} style={{ containerType: "inline-size" }}>
      <div className="relative aspect-[44/36] w-full" style={{ fontSize: "clamp(7px, 2.2cqw, 14px)" }}>
        {/* soft clay and gold light behind the window */}
        <div aria-hidden className="absolute inset-[8%] rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--primary)_30%,transparent),transparent)] blur-2xl" />
        <div aria-hidden className="absolute bottom-0 right-[6%] size-[45%] rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--sidebar-primary)_70%,transparent),transparent)] blur-2xl" />

        {/* the exam window */}
        <div className={`showcase-window absolute left-0 top-[4%] w-[84%] overflow-hidden rounded-[1.1em]${float("")}`}>
          <div className="flex items-center gap-[0.45em] border-b border-border bg-muted/70 px-[0.9em] py-[0.6em]" aria-hidden>
            <span className="size-[0.7em] rounded-full bg-[#e0a090]" />
            <span className="size-[0.7em] rounded-full bg-[#e8c98a]" />
            <span className="size-[0.7em] rounded-full bg-[#a9c49a]" />
            <span className="mx-auto rounded-full bg-card px-[1.2em] py-[0.15em] text-[0.8em] text-muted-foreground">sankaalp.in/exam</span>
          </div>
          <div className="flex items-center justify-between bg-sidebar px-[1.1em] py-[0.7em] text-sidebar-foreground">
            <span className="text-[0.95em] font-semibold">Physics Sectional</span>
            <span className="flex items-center gap-[0.8em]">
              <span className="flex items-center gap-[0.35em] text-[0.8em] text-sidebar-muted">
                <span className="pulse-dot size-[0.55em] rounded-full bg-[#a9c49a]" /> Saved
              </span>
              <span className="fig rounded-[0.4em] bg-sidebar-accent px-[0.6em] py-[0.15em] text-[0.95em]">01:24:36</span>
            </span>
          </div>
          <div className="grid grid-cols-[1fr_10.5em] bg-card">
            <div className="p-[1.2em]">
              <span className="rounded-[0.35em] bg-accent px-[0.5em] py-[0.1em] text-[0.8em] font-semibold text-accent-foreground">Question 5 of 15</span>
              <p className="mt-[0.7em] text-[1.05em] font-semibold leading-snug">A 2 kg block slides down a smooth 30° incline. What is its acceleration?</p>
              <ul className="mt-[0.9em] space-y-[0.45em]">
                {options.map(([k, v]) => (
                  <li key={k} className={`flex items-center gap-[0.7em] rounded-[0.55em] border px-[0.7em] py-[0.45em] text-[0.95em] ${k === "B" ? "border-primary bg-accent" : "border-border"}`}>
                    <span className={`grid size-[1.5em] place-items-center rounded-full text-[0.8em] font-bold ${k === "B" ? "bg-primary text-primary-foreground" : "border border-input"}`}>{k}</span>
                    <span className="fig">{v}</span>
                  </li>
                ))}
              </ul>
              {!compact && (
                <div className="mt-[1em] flex justify-between gap-[0.5em] text-[0.85em]" aria-hidden>
                  <span className="rounded-[0.45em] border border-border px-[0.8em] py-[0.35em] font-semibold">Mark for review</span>
                  <span className="rounded-[0.45em] bg-primary px-[0.8em] py-[0.35em] font-semibold text-primary-foreground">Save &amp; next</span>
                </div>
              )}
            </div>
            <div className="border-l border-border bg-background/60 p-[0.9em]">
              <p className="text-[0.8em] font-semibold text-muted-foreground">Questions</p>
              <ul className="mt-[0.6em] grid grid-cols-5 gap-[0.35em]" aria-hidden>
                {cells.map((s, i) => (
                  <li key={i} className={`grid aspect-square place-items-center rounded-[0.35em] text-[0.7em] font-bold ${cellClass[s]}`}>
                    {i + 1}
                  </li>
                ))}
              </ul>
              <ul className="mt-[0.9em] space-y-[0.3em] text-[0.72em] text-muted-foreground" aria-hidden>
                <li className="flex items-center gap-[0.5em]"><span className="size-[0.8em] rounded-[0.2em] bg-exam-answered" />Answered</li>
                <li className="flex items-center gap-[0.5em]"><span className="size-[0.8em] rounded-[0.2em] bg-exam-review" />For review</li>
                <li className="flex items-center gap-[0.5em]"><span className="size-[0.8em] rounded-[0.2em] bg-exam-not-answered" />Skipped</li>
              </ul>
            </div>
          </div>
        </div>

        {/* the result that follows */}
        <div className={`showcase-card absolute bottom-[2%] right-0 w-[48%] rounded-[1em] p-[1.2em]${float("drift-2")}`}>
          <div className="flex items-center justify-between">
            <p className="text-[0.8em] font-semibold uppercase tracking-[0.08em] text-muted-foreground">Result</p>
            <span className="rounded-full bg-[color-mix(in_oklab,var(--success)_15%,transparent)] px-[0.6em] py-[0.1em] text-[0.75em] font-bold text-success">Released</span>
          </div>
          <div className="mt-[0.7em] flex items-center gap-[1em]">
            <div className="relative">
              <ScoreRing value={33} max={48} />
              <span className="absolute inset-0 grid place-items-center text-center leading-none">
                <span>
                  <span className="stat-value block text-[1.6em]">33</span>
                  <span className="text-[0.7em] text-muted-foreground">of 48</span>
                </span>
              </span>
            </div>
            <div>
              <p className="text-[0.8em] text-muted-foreground">Rank in test</p>
              <p className="stat-value text-[1.9em] leading-none text-primary">
                #6 <span className="text-[0.5em] font-semibold text-muted-foreground">of 16</span>
              </p>
            </div>
          </div>
          <ul className="mt-[0.9em] space-y-[0.45em]">
            {topics.map(([t, v]) => (
              <li key={t} className="grid grid-cols-[7.6em_1fr_2.4em] items-center gap-[0.5em] text-[0.78em]">
                <span className="truncate">{t}</span>
                <span className="h-[0.5em] overflow-hidden rounded-full bg-muted">
                  <span className={`block h-full rounded-full ${v === 0 ? "" : v === 100 ? "bg-exam-answered" : "bg-primary"}`} style={{ width: `${v}%` }} />
                </span>
                <span className="fig text-right">{v}%</span>
              </li>
            ))}
          </ul>
        </div>

        {/* a notification toast */}
        {!compact && (
          <div className={`showcase-card absolute right-[2%] top-0 flex items-center gap-[0.6em] rounded-full py-[0.45em] pl-[0.5em] pr-[1em]${float("drift-3")}`}>
            <span className="grid size-[1.8em] place-items-center rounded-full bg-primary text-[0.85em] text-primary-foreground" aria-hidden>
              ✓
            </span>
            <span className="text-[0.82em] font-semibold">Report sent to parents</span>
          </div>
        )}
      </div>
    </div>
  );
}
