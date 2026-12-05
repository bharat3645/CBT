import * as React from "react";
import { Check, ListChecks, MonitorCheck, Upload, type LucideIcon } from "lucide-react";
import { FocusMark } from "@/components/stationery";
import { flow, flowOutcome } from "./site-content";

/**
 * How it works, as one quiet flow: three steps people take, then the result that follows on its own.
 * One light runs along the track and each step glows as it passes; everything else stays still, so the copy reads first.
 * Server component. Motion is transform and opacity only (compositor), and off under prefers-reduced-motion.
 */

const icons: Record<(typeof flow)[number]["icon"], LucideIcon> = { upload: Upload, review: ListChecks, exam: MonitorCheck };

/** Seconds for one pass of the light; each of the four stops is lit a quarter of the way along. */
const CYCLE = 6;
const lit = (i: number) => ({ animationDelay: `${(i * CYCLE * 0.75) / 3}s`, animationDuration: `${CYCLE}s` });

export function FlowGraph() {
  return (
    <div className="relative">
      {/* the track: horizontal between node centres on wide screens, vertical down the left on narrow ones */}
      <div aria-hidden className="flow-track absolute left-7 top-7 bottom-7 w-0.5 lg:inset-x-[12.5%] lg:bottom-auto lg:h-0.5 lg:w-auto">
        <div className="flow-run hidden lg:block" style={{ animationDuration: `${CYCLE}s` }}>
          <span className="flow-comet" />
        </div>
      </div>

      <ol className="relative grid gap-10 lg:grid-cols-4 lg:gap-8">
        {flow.map((step, i) => {
          const Icon = icons[step.icon];
          return (
            <li key={step.title} className="grid grid-cols-[3.5rem_minmax(0,1fr)] items-start gap-5 lg:flex lg:flex-col lg:items-center lg:gap-6 lg:text-center">
              <span className="flow-node grid size-14 place-items-center rounded-full border border-border bg-card text-primary" style={lit(i)}>
                <Icon aria-hidden className="size-6" />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-primary">Step {i + 1}</p>
                <h3 className="mt-1.5 font-display text-xl font-bold tracking-tight">{step.title}</h3>
                <p className="mt-1.5 text-base text-muted-foreground">{step.body}</p>
                <ul className="mt-4 grid gap-2 text-left text-sm lg:mx-auto lg:w-fit">
                  {step.points.map((p) => (
                    <li key={p} className="flex items-start gap-2">
                      <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-primary" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          );
        })}

        {/* the outcome: the one dark card on the page section, so the eye lands here */}
        <li className="grid grid-cols-[3.5rem_minmax(0,1fr)] items-start gap-5 lg:flex lg:flex-col lg:items-center lg:gap-6">
          <span className="flow-node flow-node-end grid size-14 place-items-center rounded-full bg-sidebar" style={lit(3)}>
            <FocusMark size={34} />
          </span>
          <div className="board w-full rounded-2xl p-5 shadow-[var(--cast-stock-lift)]">
            <h3 className="font-display text-xl font-bold tracking-tight">{flowOutcome.title}</h3>
            <p className="mt-1.5 text-sm text-sidebar-muted">{flowOutcome.body}</p>
            <dl className="mt-4 grid gap-2.5">
              {flowOutcome.audiences.map(([who, gets]) => (
                <div key={who} className="rounded-xl bg-sidebar-accent/70 px-3 py-2">
                  <dt className="text-sm font-bold">{who}</dt>
                  <dd className="text-xs text-sidebar-muted">{gets}</dd>
                </div>
              ))}
            </dl>
          </div>
        </li>
      </ol>
    </div>
  );
}
