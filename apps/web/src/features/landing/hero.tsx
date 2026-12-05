import Link from "next/link";
import { ArrowRight, CircleCheck, PlayCircle, Sparkles } from "lucide-react";
import { Button } from "@cbt/ui";
import { ProductShowcase } from "@/components/product-showcase";
import { facts, heroPoints, tickerItems } from "./site-content";

type Cta = { href: string; label: string };

/** Hero: headline and actions beside the product mockup, under a slow diagonal light, then the facts strip. */
export function Hero({ primary, secondary }: { primary: Cta; secondary: Cta }) {
  return (
    <section className="hero-bg relative overflow-hidden">
      <div aria-hidden className="hero-sweep" />
      <div aria-hidden className="hero-sweep hero-sweep-streak" />
      <div aria-hidden className="dot-grid pointer-events-none absolute inset-0" />

      <div className="wrap relative grid items-center gap-14 pb-16 pt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-10 lg:pb-24 lg:pt-20">
        <div className="hero-out">
          <div className="landing-intro">
            <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card py-1 pl-1 pr-3 text-sm font-semibold text-muted-foreground">
              <span className="rounded-full bg-primary px-2 py-0.5 text-xs text-primary-foreground">New</span>
              Built for JEE, NEET and university entrance prep
            </p>
            <h1 className="display mt-6 max-w-[11ch]">
              Paper in. <span className="text-clay">Ranks out.</span>
            </h1>
            <p className="lead mt-6 max-w-[36ch] text-muted-foreground">
              Sankaalp turns your question paper into a timed online test, then delivers scores, ranks and reports to students and parents.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button size="lg" asChild>
                <Link href={primary.href}>
                  {primary.label} <ArrowRight aria-hidden className="size-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href={secondary.href}>
                  {secondary.href === "#contact" ? null : <PlayCircle aria-hidden className="size-4" />}
                  {secondary.label}
                </Link>
              </Button>
            </div>
            <ul aria-label="Highlights" className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-muted-foreground">
              {heroPoints.map((p) => (
                <li key={p} className="flex items-center gap-2">
                  <CircleCheck aria-hidden className="size-4 text-primary" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="desk-out">
          <ProductShowcase animated className="landing-desk" />
        </div>
      </div>

      <div className="wrap relative pb-16 lg:pb-20">
        <dl className="reveal-stagger surface grid grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-border">
          {facts.map(([value, label]) => (
            <div key={label} className="flex flex-col-reverse px-6 py-6 text-center">
              <dt className="mt-1 text-sm text-muted-foreground">{label}</dt>
              <dd className="stat-value text-3xl text-primary lg:text-4xl">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/** A slow band of capability chips. The list is rendered twice for a seamless loop; the copy is hidden from screen readers. */
export function Ticker() {
  return (
    <div className="ticker overflow-hidden border-y border-border bg-card/40 py-4">
      <ul aria-label="Capabilities" className="ticker-track">
        {[...tickerItems, ...tickerItems].map((t, i) => (
          <li key={`${t}-${i}`} aria-hidden={i >= tickerItems.length || undefined} className="flex shrink-0 items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-sm font-semibold">
            <Sparkles aria-hidden className="size-3.5 text-primary" />
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}
