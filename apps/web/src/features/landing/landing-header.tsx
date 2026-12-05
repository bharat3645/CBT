"use client";

import * as React from "react";
import Link from "next/link";
import { Button } from "@cbt/ui";
import { Wordmark } from "@/components/stationery";

/**
 * Landing header. At the top it spans the page; once you scroll it lifts off into a floating pill.
 * Nav links rise on hover, and a soft clay highlight slides to whichever link is under the pointer.
 */
export function LandingHeader({ links, cta }: { links: readonly (readonly [string, string])[]; cta: { href: string; label: string } }) {
  const [scrolled, setScrolled] = React.useState(false);
  const [hover, setHover] = React.useState<{ left: number; width: number } | null>(null);
  const navRef = React.useRef<HTMLElement>(null);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const track = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const nav = navRef.current?.getBoundingClientRect();
    const a = e.currentTarget.getBoundingClientRect();
    if (nav) setHover({ left: a.left - nav.left, width: a.width });
  };

  return (
    <header data-scrolled={scrolled} className="float-header sticky top-0 z-40">
      <div className="float-header-bar wrap flex h-16 items-center justify-between gap-4">
        <Wordmark />
        <nav ref={navRef} aria-label="Sections" className="relative hidden items-center lg:flex" onMouseLeave={() => setHover(null)}>
          <span
            aria-hidden
            className="nav-glow absolute top-1/2 h-9 -translate-y-1/2 rounded-full"
            style={{ left: hover?.left ?? 0, width: hover?.width ?? 0, opacity: hover ? 1 : 0 }}
          />
          {links.map(([href, label]) => (
            <a key={href} href={href} onMouseEnter={track} onFocus={(e) => track(e as unknown as React.MouseEvent<HTMLAnchorElement>)} className="nav-link relative px-4 py-2 text-[0.95rem] font-semibold">
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Button variant="ghost" asChild>
            <Link href="/login">Log in</Link>
          </Button>
          <Button asChild className="nav-cta">
            <Link href={cta.href}>{cta.label}</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
