import Image from "next/image";
import Link from "next/link";
import { BookOpen, CalendarCheck, ChevronDown, Clock, FileText, Mail, MapPin, MessageSquareText, Phone, Target, Trophy } from "lucide-react";
import { Button } from "@cbt/ui";
import { IS_DEMO } from "@/lib/demo/flag";
import { ContactForm } from "./contact-form";
import { FlowGraph } from "./flow-graph";
import { RoleSwitcher } from "./role-switcher";
import { contact, examFacts, faqs, features, founderMessage, founders, sealed, vision } from "./site-content";
import { BrowserBar, Eyebrow, SectionHeading } from "./ui";

type Cta = { href: string; label: string };

/** Placeholders in site-content.ts are wrapped in [brackets]; they render as text, never as a live link. */
const isPlaceholder = (v: string) => v.startsWith("[");

const featureIcons = { trophy: Trophy, file: FileText, calendar: CalendarCheck, message: MessageSquareText, target: Target, book: BookOpen } as const;

/** Screenshots are 1440 x 900; they fill the 7/12 column on wide screens and the full width below. */
const SCREENSHOT_SIZES = "(min-width: 1200px) 660px, (min-width: 1024px) 56vw, calc(100vw - 32px)";

export function HowItWorks() {
  return (
    <section id="how-it-works" aria-labelledby="how-title" className="wrap scroll-mt-24 py-20 lg:py-28">
      <SectionHeading
        id="how-title"
        eyebrow="How it works"
        title="From paper to ranked results."
        lead="You do three things. Everything after the test closes happens on its own, the same day."
      />
      <div className="reveal mt-14 lg:mt-20">
        <FlowGraph />
      </div>
    </section>
  );
}

function Screenshot({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <figure className={`reveal-tilt showcase-window overflow-hidden rounded-2xl ${className}`}>
      <BrowserBar />
      <Image src={src} alt={alt} width={1440} height={900} sizes={SCREENSHOT_SIZES} className="h-auto w-full" />
    </figure>
  );
}

/** Two product screens, each with what it guarantees. */
export function ProductTour() {
  return (
    <div className="border-y border-border bg-card/40">
      <section aria-labelledby="review-title" className="wrap grid items-center gap-10 py-20 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14 lg:py-28">
        <div className="reveal">
          <Eyebrow>Paper review</Eyebrow>
          <h2 id="review-title" className="reveal-title section-title mt-3 max-w-[16ch]">Check every question before it goes live.</h2>
          <p className="mt-5 max-w-[42ch] text-base text-muted-foreground">
            Each question sits beside its source page with a confidence mark. A paper with an open flag or a missing answer key cannot be approved.
          </p>
        </div>
        <Screenshot src="/landing/review.png" alt="The paper review editor: the source page on the left, the extracted question and its flags on the right" />
      </section>

      <section aria-labelledby="exam-title" className="wrap grid items-center gap-10 pb-20 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-14 lg:pb-28">
        <Screenshot src="/landing/exam.png" alt="The live exam screen with the question, the answer options and the question palette" className="order-last lg:order-first" />
        <div className="reveal">
          <Eyebrow>Exam screen</Eyebrow>
          <h2 id="exam-title" className="reveal-title section-title mt-3 max-w-[16ch]">A test screen that behaves like the real one.</h2>
          <dl className="reveal-slide mt-8 divide-y divide-border border-y border-border">
            {examFacts.map(([t, b]) => (
              <div key={t} className="py-4">
                <dt className="font-semibold">{t}</dt>
                <dd className="mt-1 text-base text-muted-foreground">{b}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </div>
  );
}

/**
 * Features and roles in one section: what happens after a test on the left, who sees what on the right.
 * (They used to be two sections saying overlapping things.)
 */
export function Features() {
  return (
    <section id="features" aria-labelledby="features-title" className="wrap scroll-mt-24 py-20 lg:py-28">
      <SectionHeading
        id="features-title"
        eyebrow="After the test"
        title="Everything that follows a test, done for you."
        titleWidth="max-w-[20ch]"
        lead="Admins, teachers, students and parents each get their own login and see only what they need."
      />
      <div className="mt-12 grid items-start gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-8">
        <ul className="reveal-stagger grid gap-4 sm:grid-cols-2">
          {features.map((f) => {
            const Icon = featureIcons[f.icon];
            return (
              <li key={f.title} className="surface surface-hover flex gap-4 p-5">
                <span className="pop icon-tile size-11 shrink-0" aria-hidden>
                  <Icon className="size-5" />
                </span>
                <span>
                  <h3 className="text-base font-bold tracking-tight">{f.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{f.body}</p>
                </span>
              </li>
            );
          })}
        </ul>
        <div className="reveal lg:sticky lg:top-28">
          <p className="mb-3 text-sm font-bold text-muted-foreground">Who sees what</p>
          <RoleSwitcher />
        </div>
      </div>
    </section>
  );
}

export function Security({ primary }: { primary: Cta }) {
  return (
    <section aria-labelledby="security-title" className="board">
      <div className="wrap grid items-start gap-10 py-20 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-14 lg:py-28">
        <div className="reveal">
          <Eyebrow className="text-sidebar-primary">Security</Eyebrow>
          <h2 id="security-title" className="reveal-title section-title mt-3 max-w-[16ch]">Every institute is sealed off.</h2>
          <dl className="reveal-slide mt-8 divide-y divide-sidebar-border border-y border-sidebar-border">
            {sealed.map(([t, b]) => (
              <div key={t} className="py-4">
                <dt className="font-semibold">{t}</dt>
                <dd className="mt-1 text-base text-sidebar-muted">{b}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="reveal-right surface p-7 text-foreground sm:p-9">
          <h3 className="text-2xl font-semibold tracking-tight">{IS_DEMO ? "See it with a real institute’s data." : "Run your first mock this week."}</h3>
          <p className="mt-3 text-base text-muted-foreground">
            {IS_DEMO ? "Demo Academy has 25 students, three weeks of attendance and graded results. Log in as any role in one click." : "Register your institute. The platform team approves it and you are in."}
          </p>
          <Button size="lg" className="mt-6" asChild>
            <Link href={primary.href}>{IS_DEMO ? "Open the demo" : "Get started"}</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

/** Vision: heading row, then the founder's photo and her letter side by side, vertically centred on each other. */
export function Team() {
  const founder = founders[0]!;
  return (
    <section id="team" aria-labelledby="team-title" className="wrap scroll-mt-24 py-20 lg:py-28">
      <SectionHeading id="team-title" eyebrow="Our vision" title={vision.title} titleWidth="max-w-[16ch]" lead={vision.body} />

      <div className="mt-14 grid items-center gap-10 lg:mt-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
        <figure className="reveal-left surface mx-auto w-full max-w-[19rem] p-3 pb-5 sm:max-w-sm lg:mx-0">
          <Image
            src={founder.photo}
            alt={founder.photoAlt}
            width={896}
            height={1195}
            sizes="(min-width: 640px) 384px, 304px"
            className="aspect-[4/5] w-full rounded-xl object-cover object-[50%_30%]"
          />
          <figcaption className="mt-4 px-1">
            <span className="block font-display text-xl font-bold tracking-tight">{founder.name}</span>
            <span className="mt-1 inline-block rounded-full bg-accent px-2.5 py-0.5 text-xs font-bold text-accent-foreground">{founder.role}</span>
            <span className="mt-2 block text-sm text-muted-foreground">{founder.note}</span>
          </figcaption>
        </figure>

        <article aria-labelledby="note-title" className="reveal-right surface relative overflow-hidden p-8 sm:p-12">
          <span aria-hidden className="quote-pop pointer-events-none absolute right-8 top-3 font-display text-[7rem] leading-none text-primary/20">
            “
          </span>
          <Eyebrow className="relative text-primary">{founderMessage.heading}</Eyebrow>
          <h2 id="note-title" className="sr-only">
            {founderMessage.heading}
          </h2>
          <div className="relative mt-6 grid gap-5 font-display text-xl leading-relaxed sm:text-2xl sm:leading-relaxed">
            {founderMessage.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <footer className="mt-10 border-t border-border pt-6">
            <p className="font-display text-2xl font-bold tracking-tight text-primary">{founderMessage.signOff}</p>
            <p className="mt-1 text-sm text-muted-foreground">{founderMessage.signOffRole}</p>
          </footer>
        </article>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <div className="border-y border-border bg-card/40">
      <section id="faq" aria-labelledby="faq-title" className="wrap grid scroll-mt-24 items-start gap-10 py-20 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-14 lg:py-24">
        <div className="reveal">
          <Eyebrow>Questions</Eyebrow>
          <h2 id="faq-title" className="reveal-title section-title mt-3 max-w-[16ch]">What institutes ask us.</h2>
          <p className="mt-5 max-w-[34ch] text-base text-muted-foreground">
            Something else on your mind?{" "}
            <a href="#contact" className="text-link underline underline-offset-4">
              Get in touch
            </a>
            .
          </p>
        </div>
        <div className="reveal-slide surface divide-y divide-border">
          {faqs.map((f) => (
            <details key={f.q} className="group px-6 py-1">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold [&::-webkit-details-marker]:hidden">
                {f.q}
                <ChevronDown aria-hidden className="size-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
              </summary>
              <p className="pb-5 text-base text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}

const contactRows = [
  { icon: Phone, label: "Phone", value: contact.phone, href: `tel:${contact.phone.replace(/\s/g, "")}` },
  { icon: Mail, label: "Email", value: contact.email, href: `mailto:${contact.email}` },
  { icon: MapPin, label: "Based in", value: contact.city },
  { icon: Clock, label: "Hours", value: contact.hours },
];

/** Contact: details on the left, the enquiry form on the right, one sheet. */
export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="wrap scroll-mt-24 py-20 lg:py-28">
      <div className="reveal surface grid gap-12 p-6 sm:p-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 lg:p-12">
        <div>
          <Eyebrow>Contact</Eyebrow>
          <h2 id="contact-title" className="reveal-title section-title mt-3 max-w-[14ch]">Contact information</h2>
          <p className="mt-5 max-w-[42ch] text-base text-muted-foreground">{contact.body}</p>
          <ul className="mt-10 grid gap-6">
            {contactRows.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="flex items-center gap-4">
                <span className="icon-tile size-11 shrink-0" aria-hidden>
                  <Icon className="size-5" />
                </span>
                <span className="min-w-0">
                  <span className="sr-only">{label}: </span>
                  {href && !isPlaceholder(value) ? (
                    <a className="break-words text-lg font-semibold underline-offset-4 hover:underline" href={href}>
                      {value}
                    </a>
                  ) : (
                    <span className="break-words text-lg font-semibold">{value}</span>
                  )}
                </span>
              </li>
            ))}
          </ul>
          {contact.whatsapp && (
            <Button size="lg" variant="outline" className="mt-10" asChild>
              <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noopener noreferrer">
                Message on WhatsApp
              </a>
            </Button>
          )}
        </div>
        <div className="lg:border-l lg:border-border lg:pl-16">
          <Eyebrow>Message</Eyebrow>
          <h2 className="reveal-title section-title mt-3 max-w-[14ch]">Send us a message</h2>
          <p className="mb-8 mt-5 max-w-[42ch] text-base text-muted-foreground">Fill in the form and our team will get back to you within one working day.</p>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
