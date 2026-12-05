import { ArrowRight } from "lucide-react";
import { pilotOffer } from "./site-content";

/** One-line offer above the header. Static, scrolls away with the page, and links to the contact form. */
export function PilotBanner() {
  if (!pilotOffer.show) return null;
  return (
    <aside aria-label="Pilot offer" className="pilot-banner board relative z-50">
      <a href="#contact" className="wrap group flex min-h-10 items-center justify-center gap-3 py-2 text-center text-sm">
        <span className="hidden shrink-0 rounded-full bg-sidebar-primary px-2 py-0.5 text-xs font-bold text-sidebar sm:inline">{pilotOffer.label}</span>
        <span className="text-sidebar-foreground">
          <span className="hidden md:inline">{pilotOffer.text} </span>
          <span className="font-bold underline-offset-4 group-hover:underline">
            {pilotOffer.cta}
            <ArrowRight aria-hidden className="ml-1 inline size-4 transition-transform duration-200 group-hover:translate-x-1" />
          </span>
        </span>
      </a>
    </aside>
  );
}
