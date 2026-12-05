import { DEMO_URL, IS_DEMO } from "@/lib/demo/flag";
import { LandingHeader } from "@/features/landing/landing-header";
import { PilotBanner } from "@/features/landing/pilot-banner";
import { Hero, Ticker } from "@/features/landing/hero";
import { Contact, Faq, Features, HowItWorks, ProductTour, Security, Team } from "@/features/landing/sections";
import { SiteFooter } from "@/features/landing/site-footer";
import { navLinks } from "@/features/landing/site-content";
import "@/features/landing/landing.css";

const demo = { href: DEMO_URL, label: "Try the live demo" };
/** The hosted demo leads with the demo itself; a real install leads with sign-up and offers the demo beside it. */
const primary = IS_DEMO ? demo : { href: "/signup", label: "Start your institute" };
const secondary = IS_DEMO ? { href: "#contact", label: "Book a pilot" } : demo;

/**
 * Public landing page. A server component that only composes sections (src/features/landing); the header, the role
 * switcher and the contact form are the only client islands. Copy lives in site-content.ts.
 */
export default function Landing() {
  return (
    <div className="landing min-h-screen text-foreground">
      <div className="scroll-progress" aria-hidden />
      <PilotBanner />
      <LandingHeader links={navLinks} cta={{ href: primary.href, label: IS_DEMO ? "Try the demo" : "Get started" }} demo={IS_DEMO ? undefined : { href: DEMO_URL, label: "Try demo" }} />
      <main>
        <Hero primary={primary} secondary={secondary} />
        <Ticker />
        <HowItWorks />
        <ProductTour />
        <Features />
        <Security primary={primary} />
        <Team />
        <Faq />
        <Contact />
      </main>
      <SiteFooter primary={primary} />
    </div>
  );
}
