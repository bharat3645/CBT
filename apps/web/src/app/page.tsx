import { IS_DEMO } from "@/lib/demo/flag";
import { LandingHeader } from "@/features/landing/landing-header";
import { PilotBanner } from "@/features/landing/pilot-banner";
import { Hero, Ticker } from "@/features/landing/hero";
import { Contact, Faq, Features, HowItWorks, ProductTour, Security, Team } from "@/features/landing/sections";
import { SiteFooter } from "@/features/landing/site-footer";
import { navLinks } from "@/features/landing/site-content";
import "@/features/landing/landing.css";

const primary = IS_DEMO ? { href: "/login", label: "Try the live demo" } : { href: "/signup", label: "Start your institute" };

/**
 * Public landing page. A server component that only composes sections (src/features/landing); the header, the role
 * switcher and the contact form are the only client islands. Copy lives in site-content.ts.
 */
export default function Landing() {
  return (
    <div className="landing min-h-screen text-foreground">
      <div className="scroll-progress" aria-hidden />
      <PilotBanner />
      <LandingHeader links={navLinks} cta={{ href: primary.href, label: IS_DEMO ? "Try the demo" : "Get started" }} />
      <main>
        <Hero primary={primary} />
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
