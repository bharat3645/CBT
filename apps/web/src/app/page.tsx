import Link from "next/link";
import { ArrowRight, BookOpen, CalendarCheck, ChevronDown, CircleCheck, Clock, FileText, Mail, MapPin, MessageSquareText, Phone, ShieldCheck, Sparkles, Target, Trophy, Upload, ListChecks, BarChart3 } from "lucide-react";
import { Button } from "@cbt/ui";
import { IS_DEMO } from "@/lib/demo/flag";
import { Wordmark } from "@/components/stationery";
import { ProductShowcase } from "@/components/product-showcase";
import { RoleSwitcher } from "@/features/landing/role-switcher";
import { ContactForm } from "@/features/landing/contact-form";
import { LandingHeader } from "@/features/landing/landing-header";
import { WorkflowGraph } from "@/features/landing/workflow-graph";
import { contact, faqs, features, founderMessage, founders, steps, vision } from "@/features/landing/site-content";

const primary = IS_DEMO ? { href: "/login", label: "Try the live demo" } : { href: "/signup", label: "Start your institute" };

/** Placeholders in site-content.ts are wrapped in [brackets]; they render as text, never as a live link. */
const isPlaceholder = (v: string) => v.startsWith("[");

const featureIcons = { trophy: Trophy, file: FileText, calendar: CalendarCheck, message: MessageSquareText, target: Target, book: BookOpen } as const;

const heroPoints = ["No installs for students", "Autosaves offline", "Results the same day"];

const facts = [
  ["+4 / −1", "NTA-style marking built in"],
  ["3", "Exam patterns as presets"],
  ["5-state", "Question palette, like the real exam"],
  ["4 roles", "Admin, teacher, student, parent"],
] as const;

const tickerItems = [
  "NTA-style +4 / −1 marking", "Server-run timer", "Offline autosave", "Strict full-screen mode", "Word and PDF import",
  "Ranks and percentiles", "PDF result reports", "Parent alerts", "Attendance", "Teacher feedback",
  "Practice by topic", "Syllabus tracking", "Row-level security", "Insert-only audit log",
];

const stepIcons = [Upload, ListChecks, BarChart3];

const examFacts = [
  ["Server timer", "The clock lives on the server, so a refresh or a second tab cannot buy time."],
  ["Autosave offline", "Answers queue in the browser and sync the moment the connection returns."],
  ["Strict mode", "Leaving full screen is logged as an incident the teacher can review."],
];

const sealed = [
  ["Row-level security", "Every tenant table is filtered by the database itself, not by application code."],
  ["Insert-only audit log", "Changes are recorded by triggers that nobody can edit or delete."],
  ["Attacked in every build", "A test calls every endpoint as another institute and expects to be refused."],
];

const navLinks = [
  ["#platform", "Platform"],
  ["#how-it-works", "How it works"],
  ["#features", "Features"],
  ["#team", "Team"],
  ["#faq", "FAQ"],
  ["#contact", "Contact"],
] as const;

/** Window chrome above a product screenshot. */
function BrowserBar() {
  return (
    <div aria-hidden className="flex items-center gap-1.5 border-b border-border bg-muted/70 px-4 py-2.5">
      <span className="size-2.5 rounded-full bg-[#e0a090]" />
      <span className="size-2.5 rounded-full bg-[#e8c98a]" />
      <span className="size-2.5 rounded-full bg-[#a9c49a]" />
    </div>
  );
}

/** Small uppercase label above a section title. */
function Eyebrow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <p className={`text-sm font-bold uppercase tracking-[0.1em] text-primary ${className}`}>{children}</p>;
}

/** Public landing page. Server component; only the role switcher is interactive (the FAQ uses native <details>). */
export default function Landing() {
  const founder = founders[0];
  return (
    <div className="landing min-h-screen text-foreground">
      <div className="scroll-progress" aria-hidden />
      <LandingHeader links={navLinks} cta={{ href: primary.href, label: IS_DEMO ? "Try the demo" : "Get started" }} />

      <main>
        {/* Hero */}
        <section className="hero-bg relative overflow-hidden">
          <div aria-hidden className="hero-sweep" />
          <div aria-hidden className="hero-sweep hero-sweep-2" />
          <div aria-hidden className="dot-grid pointer-events-none absolute inset-0" />
          <div className="wrap relative grid items-center gap-14 pb-16 pt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-10 lg:pb-24 lg:pt-20">
            <div className="hero-out">
              <div className="landing-intro">
                <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 py-1 pl-1 pr-3 text-sm font-semibold text-muted-foreground backdrop-blur">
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
                    <a href="#contact">Book a pilot</a>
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

          {/* Facts strip */}
          <div className="wrap relative pb-16 lg:pb-20">
            <dl className="reveal-stagger surface grid grid-cols-2 divide-border lg:grid-cols-4 lg:divide-x">
              {facts.map(([v, l]) => (
                <div key={l} className="px-6 py-6 text-center">
                  <dt className="sr-only">{l}</dt>
                  <dd>
                    <span className="stat-value block text-3xl text-primary lg:text-4xl">{v}</span>
                    <span className="mt-1 block text-sm text-muted-foreground">{l}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Capability ticker */}
        <div className="ticker overflow-hidden border-y border-border bg-card/40 py-4" aria-label="Capabilities">
          <ul className="ticker-track">
            {[...tickerItems, ...tickerItems].map((t, i) => (
              <li key={i} aria-hidden={i >= tickerItems.length} className="flex shrink-0 items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-sm font-semibold">
                <Sparkles aria-hidden className="size-3.5 text-primary" />
                {t}
              </li>
            ))}
          </ul>
        </div>

        {/* Platform workflow */}
        <section id="platform" aria-labelledby="platform-title" className="wrap scroll-mt-24 py-20 lg:py-28">
          <div className="reveal grid items-end gap-6 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-14">
            <div>
              <Eyebrow>The platform</Eyebrow>
              <h2 id="platform-title" className="reveal-title section-title mt-3 max-w-[18ch]">One flow, from paper to parent.</h2>
            </div>
            <p className="max-w-[44ch] text-lg text-muted-foreground lg:pb-2">
              Three lanes run on their own. You upload a paper and approve it; everything after that happens without a spreadsheet.
            </p>
          </div>
          <div className="reveal mt-12 lg:mt-16">
            <WorkflowGraph />
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" aria-labelledby="how-title" className="scroll-mt-20 border-y border-border bg-card/40">
          <div className="wrap py-20 lg:py-28">
            <div className="reveal">
              <Eyebrow>How it works</Eyebrow>
              <h2 id="how-title" className="reveal-title section-title mt-3 max-w-[20ch]">From paper to ranked results in three steps.</h2>
            </div>
            <div className="relative mt-12">
              <div aria-hidden className="step-line absolute left-[8%] right-[8%] top-1/2 hidden h-px border-t border-dashed border-primary/50 md:block" />
              <ol className="reveal-stagger relative grid gap-6 md:grid-cols-3">
              {steps.map((s, i) => (
                <li key={s.title} className="surface surface-hover relative flex flex-col gap-3 p-7">
                  <span className="absolute right-6 top-5 stat-value text-5xl text-primary/15" aria-hidden>
                    0{i + 1}
                  </span>
                  {(() => {
                    const Icon = stepIcons[i]!;
                    return (
                      <span className="pop icon-tile size-12" aria-hidden>
                        <Icon className="size-5" />
                      </span>
                    );
                  })()}
                  <h3 className="text-lg font-bold tracking-tight">{s.title}</h3>
                  <p className="text-base text-muted-foreground">{s.body}</p>
                </li>
              ))}
              </ol>
            </div>
          </div>
        </section>

        {/* Review editor */}
        <section className="wrap grid items-center gap-10 py-20 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14 lg:py-28">
          <div className="reveal">
            <Eyebrow>Paper review</Eyebrow>
            <h2 className="reveal-title section-title mt-3 max-w-[16ch]">Check every question before it goes live.</h2>
            <p className="mt-5 max-w-[42ch] text-base text-muted-foreground">
              Each question sits beside its source page with a confidence mark. A paper with an open flag or a missing answer key cannot be approved.
            </p>
          </div>
          <figure className="reveal-tilt showcase-window overflow-hidden rounded-2xl">
            <BrowserBar />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/landing/review.png" width={1440} height={900} alt="The paper review editor: the source page on the left, the extracted question and its flags on the right" className="w-full" />
          </figure>
        </section>

        {/* Exam screen */}
        <section className="wrap grid items-center gap-10 pb-20 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-14 lg:pb-28">
          <figure className="reveal-tilt showcase-window order-last overflow-hidden rounded-2xl lg:order-first">
            <BrowserBar />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/landing/exam.png" width={1440} height={900} alt="The live exam screen with the question, the answer options and the question palette" className="w-full" />
          </figure>
          <div className="reveal">
            <Eyebrow>Exam screen</Eyebrow>
            <h2 className="reveal-title section-title mt-3 max-w-[16ch]">A test screen that behaves like the real one.</h2>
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

        {/* Features */}
        <section id="features" aria-labelledby="features-title" className="scroll-mt-20 border-y border-border bg-card/40">
          <div className="wrap py-20 lg:py-28">
            <div className="reveal">
              <Eyebrow>After the test</Eyebrow>
              <h2 id="features-title" className="reveal-title section-title mt-3 max-w-[20ch]">Everything that follows a test, done for you.</h2>
            </div>
            <ul className="reveal-stagger mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((f) => {
                const Icon = featureIcons[f.icon];
                return (
                  <li key={f.title} className="surface surface-hover flex flex-col gap-3 p-7">
                    <span className="pop icon-tile size-12" aria-hidden>
                      <Icon className="size-5" />
                    </span>
                    <h3 className="text-lg font-bold tracking-tight">{f.title}</h3>
                    <p className="text-base text-muted-foreground">{f.body}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* Roles */}
        <section className="wrap grid items-start gap-10 py-20 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14 lg:py-28">
          <div className="reveal">
            <Eyebrow>For everyone involved</Eyebrow>
            <h2 className="reveal-title section-title mt-3 max-w-[16ch]">One workspace for each person.</h2>
            <p className="mt-5 max-w-[38ch] text-base text-muted-foreground">Admins, teachers, students and parents each get their own login and see only what they need.</p>
          </div>
          <div className="reveal">
            <RoleSwitcher />
          </div>
        </section>

        {/* Security */}
        <section className="board">
          <div className="wrap grid items-start gap-10 py-20 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-14 lg:py-28">
            <div className="reveal">
              <Eyebrow className="text-sidebar-primary!">Security</Eyebrow>
              <h2 className="reveal-title section-title mt-3 max-w-[16ch]">Every institute is sealed off.</h2>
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

        {/* Vision: heading row, then the founder's photo and her letter side by side, vertically centred on each other */}
        <section id="team" aria-labelledby="team-title" className="wrap scroll-mt-20 py-20 lg:py-28">
          <div className="grid items-end gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
            <div className="reveal">
              <Eyebrow>Our vision</Eyebrow>
              <h2 id="team-title" className="reveal-title section-title mt-3 max-w-[16ch]">{vision.title}</h2>
            </div>
            <p className="reveal max-w-[46ch] text-lg text-muted-foreground lg:pb-2">{vision.body}</p>
          </div>

          <div className="mt-14 grid items-center gap-10 lg:mt-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
            <figure className="reveal-left surface mx-auto w-full max-w-[19rem] p-3 pb-5 sm:max-w-sm lg:mx-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={founder.photo} alt={founder.photoAlt} width={896} height={1195} loading="lazy" className="aspect-[4/5] w-full rounded-xl object-cover object-[50%_30%]" />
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
              <Eyebrow className="relative">{founderMessage.heading}</Eyebrow>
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

        {/* FAQ */}
        <section id="faq" aria-labelledby="faq-title" className="scroll-mt-20 border-y border-border bg-card/40">
          <div className="wrap grid items-start gap-10 py-20 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-14 lg:py-24">
            <div className="reveal">
              <Eyebrow>Questions</Eyebrow>
              <h2 id="faq-title" className="reveal-title section-title mt-3 max-w-[16ch]">What institutes ask us.</h2>
              <p className="mt-5 max-w-[34ch] text-base text-muted-foreground">
                Something else on your mind? <a href="#contact" className="text-link underline underline-offset-4">Get in touch</a>.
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
          </div>
        </section>

        {/* Contact: details on the left, the enquiry form on the right, one sheet */}
        <section id="contact" aria-labelledby="contact-title" className="wrap scroll-mt-20 py-20 lg:py-28">
          <div className="reveal surface grid gap-12 p-6 sm:p-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 lg:p-12">
            <div>
              <Eyebrow>Contact</Eyebrow>
              <h2 id="contact-title" className="reveal-title section-title mt-3 max-w-[14ch]">Contact information</h2>
              <p className="mt-5 max-w-[42ch] text-base text-muted-foreground">{contact.body}</p>
              <ul className="mt-10 grid gap-6">
                {[
                  { icon: Phone, label: "Phone", value: contact.phone, href: `tel:${contact.phone.replace(/\s/g, "")}` },
                  { icon: Mail, label: "Email", value: contact.email, href: `mailto:${contact.email}` },
                  { icon: MapPin, label: "Based in", value: contact.city },
                  { icon: Clock, label: "Hours", value: contact.hours },
                ].map(({ icon: Icon, label, value, href }) => (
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
      </main>

      <footer className="board">
        <div className="wrap grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[minmax(0,2fr)_repeat(3,minmax(0,1fr))]">
          <div>
            <Wordmark tone="board" className="text-sidebar-foreground" />
            <p className="mt-4 max-w-[32ch] text-sm text-sidebar-muted">Online tests, results and reports for coaching institutes preparing students for entrance exams.</p>
          </div>
          <nav aria-label="Product">
            <p className="text-sm font-semibold text-sidebar-foreground">Product</p>
            <ul className="mt-3 grid gap-2 text-sm text-sidebar-muted">
              <li><a href="#how-it-works" className="hover:text-sidebar-foreground">How it works</a></li>
              <li><a href="#features" className="hover:text-sidebar-foreground">Features</a></li>
              <li><a href="#faq" className="hover:text-sidebar-foreground">FAQ</a></li>
            </ul>
          </nav>
          <nav aria-label="Company">
            <p className="text-sm font-semibold text-sidebar-foreground">Company</p>
            <ul className="mt-3 grid gap-2 text-sm text-sidebar-muted">
              <li><a href="#team" className="hover:text-sidebar-foreground">Vision and team</a></li>
              <li><a href="#contact" className="hover:text-sidebar-foreground">Contact</a></li>
            </ul>
          </nav>
          <nav aria-label="Account">
            <p className="text-sm font-semibold text-sidebar-foreground">Account</p>
            <ul className="mt-3 grid gap-2 text-sm text-sidebar-muted">
              <li><Link href="/login" className="hover:text-sidebar-foreground">Log in</Link></li>
              <li><Link href={primary.href} className="hover:text-sidebar-foreground">{primary.label}</Link></li>
            </ul>
          </nav>
        </div>
        <div className="border-t border-sidebar-border">
          <p className="wrap py-5 text-sm text-sidebar-muted">© {new Date().getFullYear()} Sankaalp. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
