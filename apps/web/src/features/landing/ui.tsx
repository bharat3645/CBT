import * as React from "react";

/** Small uppercase label above a section title. */
export function Eyebrow({ children, className = "text-primary" }: { children: React.ReactNode; className?: string }) {
  return <p className={`text-sm font-bold uppercase tracking-[0.1em] ${className}`}>{children}</p>;
}

/**
 * The heading every landing section opens with: eyebrow, title and an optional lead.
 * With a lead, title and lead sit side by side on wide screens (the lead aligned to the title's baseline).
 */
export function SectionHeading({
  id,
  eyebrow,
  title,
  lead,
  eyebrowClassName,
  titleWidth = "max-w-[18ch]",
}: {
  id?: string;
  eyebrow: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  eyebrowClassName?: string;
  titleWidth?: string;
}) {
  const head = (
    <div>
      <Eyebrow className={eyebrowClassName}>{eyebrow}</Eyebrow>
      <h2 id={id} className={`reveal-title section-title mt-3 ${titleWidth}`}>
        {title}
      </h2>
    </div>
  );
  if (!lead) return <div className="reveal">{head}</div>;
  return (
    <div className="reveal grid items-end gap-6 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-14">
      {head}
      <p className="max-w-[44ch] text-lg text-muted-foreground lg:pb-2">{lead}</p>
    </div>
  );
}

/** Window chrome above a product screenshot. */
export function BrowserBar() {
  return (
    <div aria-hidden className="flex items-center gap-1.5 border-b border-border bg-muted/70 px-4 py-2.5">
      <span className="size-2.5 rounded-full bg-[#e0a090]" />
      <span className="size-2.5 rounded-full bg-[#e8c98a]" />
      <span className="size-2.5 rounded-full bg-[#a9c49a]" />
    </div>
  );
}
