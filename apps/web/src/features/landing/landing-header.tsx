"use client";

import * as React from "react";
import Link from "next/link";
import { Button } from "@cbt/ui";
import { Wordmark } from "@/components/stationery";

type NavLink = readonly [href: string, label: string];
type Cta = { href: string; label: string };

/**
 * Landing header. At the top it spans the page; once you scroll it lifts off into a floating pill.
 * Nav links rise on hover and a soft clay highlight glides to whichever link is under the pointer.
 *
 * The scrolled state comes from an IntersectionObserver on a sentinel at the top of the page, so nothing runs per
 * scroll event; the highlight moves with transform, so it never triggers layout.
 */
export function LandingHeader({ links, cta, demo }: { links: readonly NavLink[]; cta: Cta; demo?: Cta }) {
  const [scrolled, setScrolled] = React.useState(false);
  const [glow, setGlow] = React.useState<{ x: number; width: number } | null>(null);
  const sentinel = React.useRef<HTMLDivElement>(null);
  const nav = React.useRef<HTMLElement>(null);

  React.useEffect(() => {
    const el = sentinel.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setScrolled(!entry!.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const moveGlow = (e: React.SyntheticEvent<HTMLAnchorElement>) => {
    const box = nav.current?.getBoundingClientRect();
    const link = e.currentTarget.getBoundingClientRect();
    if (box) setGlow({ x: link.left - box.left, width: link.width });
  };

  return (
    <>
      <div ref={sentinel} aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-6" />
      <header data-scrolled={scrolled} className="float-header sticky top-0 z-40">
        <div className="float-header-bar wrap flex h-16 items-center justify-between gap-4">
          <Wordmark />
          <nav ref={nav} aria-label="Sections" className="relative hidden items-center lg:flex" onMouseLeave={() => setGlow(null)}>
            <span
              aria-hidden
              className="nav-glow absolute left-0 top-1/2 -mt-[18px] h-9 rounded-full"
              style={{ width: glow?.width ?? 0, transform: `translateX(${glow?.x ?? 0}px)`, opacity: glow ? 1 : 0 }}
            />
            {links.map(([href, label]) => (
              <a key={href} href={href} onMouseEnter={moveGlow} onFocus={moveGlow} onBlur={() => setGlow(null)} className="nav-link relative px-4 py-2 text-[0.95rem] font-semibold">
                {label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Button variant="ghost" asChild>
              <Link href="/login">Log in</Link>
            </Button>
            {demo && (
              <Button variant="outline" asChild className="nav-cta hidden sm:inline-flex">
                <Link href={demo.href}>{demo.label}</Link>
              </Button>
            )}
            <Button asChild className="nav-cta">
              <Link href={cta.href}>{cta.label}</Link>
            </Button>
          </div>
        </div>
      </header>
    </>
  );
}
