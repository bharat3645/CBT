import Link from "next/link";

/** Brand marks: the Focus mark, the drawn wordmark and the two together as the logo. */

/**
 * The Focus mark: three circles, radii 48 / 32 / 16, each 6 units above the bottom of the one around it.
 * Set in the clay and cream palette (light clay, deep clay, golden cream, a deep clay pupil).
 */
export function FocusMark({ size = 28, pupil = "#7A4A39", className = "" }: { size?: number; pupil?: string; className?: string }) {
  return (
    <svg viewBox="12 12 96 96" width={size} height={size} aria-hidden className={className}>
      <circle cx="60" cy="60" r="48" fill="#A86B53" />
      <circle cx="60" cy="70" r="32" fill="#7A4A39" />
      <circle cx="60" cy="80" r="16" fill="#F3DFB4" />
      <circle cx="60" cy="80" r="5" fill={pupil} />
    </svg>
  );
}

/** The drawn "sankaalp" wordmark: monoline, 8-unit stroke, 40-unit x-height. Strokes in currentColor. */
const WORDMARK_PATH =
  "M20.8,-33.5 A9,9 0 1 0 13,-20 A9,9 0 1 1 5.2,-6.5 M70,-20 A16,16 0 1 0 38,-20 A16,16 0 1 0 70,-20 M70,-40 V0 M86,-40 V0 M86,-20 A16,16 0 0 1 118,-20 V0 M134,-58 V0 M137,-15 L158.3,-37.2 M146,-24 L162.2,-2.4 M212,-20 A16,16 0 1 0 180,-20 A16,16 0 1 0 212,-20 M212,-40 V0 M260,-20 A16,16 0 1 0 228,-20 A16,16 0 1 0 260,-20 M260,-40 V0 M276,-58 V0 M292,-40 V18 M324,-20 A16,16 0 1 0 292,-20 A16,16 0 1 0 324,-20";

export function WordmarkType({ height = 18, className = "" }: { height?: number; className?: string }) {
  return (
    <svg viewBox="0 -62 328 84" height={height} width={(height * 328) / 84} aria-hidden className={className}>
      <path d={WORDMARK_PATH} fill="none" stroke="currentColor" strokeWidth="8" />
    </svg>
  );
}

/** The logo: Focus mark plus the drawn wordmark. `tone` says what it sits on: paper ("ink") or the Midnight board. */
export function Wordmark({ className = "", tone = "ink", href = "/" }: { className?: string; tone?: "ink" | "board"; href?: string }) {
  return (
    <Link href={href} aria-label="Sankaalp" className={`inline-flex items-center gap-2.5 ${className}`}>
      <FocusMark pupil="#7A4A39" />
      <WordmarkType />
    </Link>
  );
}
