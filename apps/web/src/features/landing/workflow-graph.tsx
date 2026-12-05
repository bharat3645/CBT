import * as React from "react";
import {
  BarChart3,
  CalendarCheck,
  CheckCheck,
  CloudUpload,
  FileText,
  GraduationCap,
  ListChecks,
  Presentation,
  ScanText,
  Send,
  ShieldCheck,
  Timer,
  Trophy,
  Upload,
  Users,
  type LucideIcon,
} from "lucide-react";
import { FocusMark } from "@/components/stationery";

/**
 * The platform as a live workflow: three lanes (paper, exam, results) run left to right, each step lighting up in turn,
 * and all three converge on one same-day result that reaches students, parents and teachers.
 * Every step is something the product does today. Server component; the motion is CSS and SVG only.
 */

type Step = { icon: LucideIcon; label: string };
const lanes: { tag: string; title: string; steps: Step[] }[] = [
  {
    tag: "01",
    title: "Paper in",
    steps: [
      { icon: Upload, label: "Upload Word or PDF" },
      { icon: ShieldCheck, label: "Virus scanned" },
      { icon: ScanText, label: "Questions extracted" },
      { icon: ListChecks, label: "Teacher approves" },
    ],
  },
  {
    tag: "02",
    title: "Exam live",
    steps: [
      { icon: CalendarCheck, label: "Assigned to batches" },
      { icon: Timer, label: "Server-run timer" },
      { icon: CloudUpload, label: "Autosaves offline" },
      { icon: Send, label: "Auto-submitted" },
    ],
  },
  {
    tag: "03",
    title: "Results out",
    steps: [
      { icon: CheckCheck, label: "Graded +4 / −1" },
      { icon: Trophy, label: "Ranks and percentiles" },
      { icon: BarChart3, label: "Topic analysis" },
      { icon: FileText, label: "PDF report" },
    ],
  },
];

const outputs: { icon: LucideIcon; who: string; gets: string }[] = [
  { icon: GraduationCap, who: "Students", gets: "Score, rank and weak topics" },
  { icon: Users, who: "Parents", gets: "Report and an alert" },
  { icon: Presentation, who: "Teachers", gets: "Batch-wide analysis" },
];

/** Paths from each lane's middle (y = 50, 150, 250) into the hub (y = 150), in a 100 x 300 box stretched to fit. */
const curves = ["M0 50 C55 50 45 150 100 150", "M0 150 L100 150", "M0 250 C55 250 45 150 100 150"];

const STEP_GAP = 0.45; // seconds between one step lighting up and the next
const CYCLE = STEP_GAP * 12 + 1.2;

export function WorkflowGraph() {
  return (
    <div className="grid items-center gap-6 lg:grid-cols-[minmax(0,1fr)_88px_minmax(0,17rem)] lg:gap-0">
      <div className="grid gap-4">
        {lanes.map((lane, li) => (
          <div key={lane.title} className="lane surface p-4 sm:p-5">
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-primary">
              <span className="rounded-full bg-accent px-2 py-0.5 text-accent-foreground">{lane.tag}</span>
              {lane.title}
            </p>
            <ol className="mt-4 grid grid-cols-2 gap-3 sm:flex sm:items-stretch sm:gap-0">
              {lane.steps.map((s, si) => {
                const Icon = s.icon;
                const n = li * 4 + si;
                return (
                  <React.Fragment key={s.label}>
                    {si > 0 && (
                      <li aria-hidden className="flow-link relative hidden min-w-5 flex-1 self-center sm:block">
                        <span className="flow-dot" style={{ animationDelay: `${(n - 0.5) * STEP_GAP}s`, animationDuration: `${CYCLE}s` }} />
                      </li>
                    )}
                    <li
                      className="flow-node flex flex-col items-center gap-2 rounded-xl border border-border bg-background/70 px-2 py-3 text-center sm:w-[7.5rem] sm:shrink-0"
                      style={{ animationDelay: `${n * STEP_GAP}s`, animationDuration: `${CYCLE}s` }}
                    >
                      <span className="icon-tile size-9" aria-hidden>
                        <Icon className="size-4" />
                      </span>
                      <span className="text-[0.8rem] font-semibold leading-tight">{s.label}</span>
                    </li>
                  </React.Fragment>
                );
              })}
            </ol>
          </div>
        ))}
      </div>

      {/* the three lanes converge on the hub */}
      <svg aria-hidden viewBox="0 0 100 300" preserveAspectRatio="none" className="hidden h-full w-full lg:block">
        {curves.map((d, i) => (
          <g key={d}>
            <path d={d} fill="none" stroke="var(--border)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
            <path d={d} fill="none" stroke="var(--primary)" strokeWidth="2" strokeDasharray="6 8" vectorEffect="non-scaling-stroke" className="flow-dash" />
            {/* a round-capped zero-length dash: stays a perfect dot however the box is stretched */}
            <path d={d} pathLength={100} fill="none" stroke="var(--primary)" strokeWidth="9" strokeLinecap="round" strokeDasharray="0.001 200" vectorEffect="non-scaling-stroke" className="flow-orb" style={{ animationDelay: `${i * 0.6}s` }} />
          </g>
        ))}
      </svg>
      <div aria-hidden className="mx-auto h-10 w-px border-l-2 border-dashed border-primary/60 lg:hidden" />

      {/* the hub */}
      <div className="surface relative overflow-hidden p-6 text-center">
        <div aria-hidden className="absolute inset-x-0 top-0 h-28 bg-[radial-gradient(60%_100%_at_50%_0%,color-mix(in_oklab,var(--sidebar-primary)_80%,transparent),transparent)]" />
        <div className="relative mx-auto grid size-20 place-items-center">
          <span aria-hidden className="hub-ripple absolute inset-0 rounded-full border-2 border-primary/40" />
          <span aria-hidden className="hub-ripple absolute inset-0 rounded-full border-2 border-primary/40 [animation-delay:1.2s]" />
          <span className="grid size-16 place-items-center rounded-full bg-card shadow-[var(--cast-stock-lift)]">
            <FocusMark size={40} />
          </span>
        </div>
        <p className="relative mt-4 font-display text-xl font-bold tracking-tight">Same-day result</p>
        <p className="relative text-sm text-muted-foreground">Released the moment the test closes</p>
        <ul className="relative mt-5 grid gap-2 text-left">
          {outputs.map(({ icon: Icon, who, gets }) => (
            <li key={who} className="flex items-center gap-3 rounded-xl border border-border bg-background/70 px-3 py-2.5">
              <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-accent text-accent-foreground" aria-hidden>
                <Icon className="size-4" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-bold">{who}</span>
                <span className="block text-xs text-muted-foreground">{gets}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
