/** True only in the hosted demo build (NEXT_PUBLIC_DEMO=1). Inlined at build time, so real builds carry none of the mock. */
export const IS_DEMO = process.env.NEXT_PUBLIC_DEMO === "1";

/** Local dev installs can show the one-click demo accounts too (the seed creates them). */
export const SHOW_DEMO_LOGINS = process.env.NEXT_PUBLIC_SHOW_DEMO_LOGINS === "1";

/**
 * Where "Try the live demo" leads. This app's own sign-in when it has one-click demo accounts (the hosted demo, or a
 * dev install with SHOW_DEMO_LOGINS); otherwise the hosted demo site, overridable with NEXT_PUBLIC_DEMO_URL.
 */
export const DEMO_URL = IS_DEMO || SHOW_DEMO_LOGINS ? "/login" : (process.env.NEXT_PUBLIC_DEMO_URL ?? "https://www.sankaalp.in/login");
