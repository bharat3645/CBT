import Link from "next/link";
import { BookOpen, CalendarCheck, ChevronDown, Clock, FileText, Mail, MapPin, MessageSquareText, Phone, Target, Trophy } from "lucide-react";
import { Button } from "@cbt/ui";
import { IS_DEMO } from "@/lib/demo/flag";
import { PaperDesk, Wordmark } from "@/components/stationery";
import { RoleSwitcher } from "@/features/landing/role-switcher";
import { ContactForm } from "@/features/landing/contact-form";
import { contact, examPatterns, faqs, features, founderMessage, founders, steps, vision } from "@/features/landing/site-content";

const primary = IS_DEMO ? { href: "/login", label: "Try the live demo" } : { href: "/signup", label: "Start your institute" };

/** Placeholders in site-content.ts are wrapped in [brackets]; they render as text, never as a live link. */
const isPlaceholder = (v: string) => v.startsWith("[");

const featureIcons = { trophy: Trophy, file: FileText, calendar: CalendarCheck, message: MessageSquareText, target: Target, book: BookOpen } as const;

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
  ["#how-it-works", "How it works"],
  ["#features", "Features"],
  ["#team", "Team"],
  ["#faq", "FAQ"],
  ["#contact", "Contact"],
] as const;

/** Small uppercase label above a section title. */
function Eyebrow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <p className={`text-sm font-semibold uppercase tracking-[0.08em] text-muted-foreground ${className}`}>{children}</p>;
}

/** Public landing page. Server component; only the role switcher is interactive (the FAQ uses native <details>). */
export default function Landing() {
  const founder = founders[0];
  return (
    <div className="landing min-h-screen bg-background text-foreground">
      <div className="scroll-progress" aria-hidden />
      <header className="landing-header sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-sm">
        <div className="wrap flex h-16 items-center justify-between gap-4">
          <Wordmark />
          <nav aria-label="Sections" className="hidden items-center gap-1 lg:flex">
            {navLinks.map(([href, label]) => (
              <Button key={href} variant="ghost" asChild>
                <a href={href}>{label}</a>
              </Button>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Button variant="ghost" asChild>
              <Link href="/login">Log in</Link>
            </Button>
            <Button asChild>
              <Link href={primary.href}>{IS_DEMO ? "Try the demo" : "Get started"}</Link>
            </Button>
          </div>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="wrap grid items-center gap-12 pb-20 pt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-10 lg:pb-28 lg:pt-20">
          <div className="hero-out">
          <div className="landing-intro">
            <h1 className="display max-w-[11ch]">Paper in. Ranks out.</h1>
            <p className="lead mt-6 max-w-[34ch] text-muted-foreground">
              Sankaalp turns your question paper into a timed online test, then delivers scores, ranks and reports to students and parents.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button size="lg" asChild>
                <Link href={primary.href}>{primary.label}</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href="#contact">Book a pilot</a>
              </Button>
            </div>
            <ul aria-label="Exam patterns" className="mt-8 flex flex-wrap gap-2">
              {examPatterns.map((p) => (
                <li key={p} className="rounded-full border border-border bg-card px-3 py-1 text-xs font-semibold text-muted-foreground">
                  {p}
                </li>
              ))}
            </ul>
          </div>
          </div>
          <div className="desk-out">
            <PaperDesk animated className="landing-desk shadow-[var(--edge-stock)]" />
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" aria-labelledby="how-title" className="scroll-mt-20 border-y border-border bg-muted/60">
          <div className="wrap py-20 lg:py-28">
            <div className="reveal">
              <Eyebrow>How it works</Eyebrow>
              <h2 id="how-title" className="reveal-title section-title mt-3 max-w-[20ch]">From paper to ranked results in three steps.</h2>
            </div>
            <div className="relative mt-12">
              <div aria-hidden className="step-line absolute left-[8%] right-[8%] top-1/2 hidden h-px bg-primary/50 md:block" />
              <ol className="reveal-stagger relative grid gap-6 md:grid-cols-3">
              {steps.map((s, i) => (
                <li key={s.title} className="stock flex flex-col gap-3 p-6">
                  <span className="pop stat-value inline-block w-fit text-4xl text-primary" aria-hidden>
                    {i + 1}
                  </span>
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
          <figure className="reveal-tilt stock-tex p-2 sm:p-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/landing/review.png" width={1440} height={900} alt="The paper review editor: the source page on the left, the extracted question and its flags on the right" className="w-full rounded-md" />
          </figure>
        </section>

        {/* Exam screen */}
        <section className="wrap grid items-center gap-10 pb-20 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-14 lg:pb-28">
          <figure className="reveal-tilt stock-tex order-last p-2 sm:p-3 lg:order-first">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/landing/exam.png" width={1440} height={900} alt="The live exam screen with the question, the answer options and the question palette" className="w-full rounded-md" />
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
        <section id="features" aria-labelledby="features-title" className="scroll-mt-20 border-y border-border bg-muted/60">
          <div className="wrap py-20 lg:py-28">
            <div className="reveal">
              <Eyebrow>After the test</Eyebrow>
              <h2 id="features-title" className="reveal-title section-title mt-3 max-w-[20ch]">Everything that follows a test, done for you.</h2>
            </div>
            <ul className="reveal-stagger mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((f) => {
                const Icon = featureIcons[f.icon];
                return (
                  <li key={f.title} className="stock lift flex flex-col gap-3 p-6">
                    <span className="pop grid size-11 place-items-center rounded-lg bg-accent text-accent-foreground" aria-hidden>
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
              <Eyebrow className="text-sidebar-muted">Security</Eyebrow>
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
            <div className="reveal-right stock-tex rotate-[1.2deg] p-6 sm:p-8">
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
            <figure className="reveal-left stock-tex mx-auto w-full max-w-[19rem] -rotate-[1.5deg] sm:max-w-sm p-3 pb-5 lg:mx-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={founder.photo} alt={founder.photoAlt} width={896} height={1195} loading="lazy" className="aspect-[4/5] w-full rounded-md object-cover object-[50%_30%]" />
              <figcaption className="mt-4 px-1">
                <span className="block font-display text-xl font-bold tracking-tight">{founder.name}</span>
                <span className="pressed mt-0.5 block text-sm">{founder.role}</span>
                <span className="mt-2 block text-sm text-muted-foreground">{founder.note}</span>
              </figcaption>
            </figure>

            <article aria-labelledby="note-title" className="reveal-right stock-tex relative p-8 sm:p-12">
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
        <section id="faq" aria-labelledby="faq-title" className="scroll-mt-20 border-y border-border bg-muted/60">
          <div className="wrap grid items-start gap-10 py-20 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-14 lg:py-24">
            <div className="reveal">
              <Eyebrow>Questions</Eyebrow>
              <h2 id="faq-title" className="reveal-title section-title mt-3 max-w-[16ch]">What institutes ask us.</h2>
              <p className="mt-5 max-w-[34ch] text-base text-muted-foreground">
                Something else on your mind? <a href="#contact" className="text-link underline underline-offset-4">Get in touch</a>.
              </p>
            </div>
            <div className="reveal-slide stock divide-y divide-border">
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
          <div className="reveal stock grid gap-12 p-6 sm:p-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 lg:p-12">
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
                    <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-accent text-accent-foreground" aria-hidden>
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
