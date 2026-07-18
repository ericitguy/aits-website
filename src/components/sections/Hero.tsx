import Link from "next/link";
import { Button } from "@/components/ui/button";
/**
 * Imported statically. Lazy-loading via next/dynamic was tried and showed
 * no reliable benefit — repeat Lighthouse mobile runs of an identical
 * build vary by roughly ten points (84/93/93), which is wider than the
 * difference being tested. Static import is kept because it is simpler.
 * If you revisit this, average several runs before drawing a conclusion.
 */
import { ParticleField } from "./ParticleField";

interface Cta {
  label: string;
  href: string;
}

export function Hero({
  eyebrow,
  headline,
  subhead,
  primaryCta,
  secondaryCta,
  compact = false,
}: {
  eyebrow?: string;
  headline: string;
  subhead: string;
  primaryCta?: Cta;
  secondaryCta?: Cta;
  compact?: boolean;
}) {
  return (
    <section
      className={`relative isolate overflow-hidden bg-petrol-900 ${
        compact ? "py-20 lg:py-28" : "min-h-[82vh] py-28 lg:py-40"
      }`}
    >
      {/* Signature gradient — use 1 of 4 sitewide. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_15%_20%,#0E8A3E33,transparent_55%),radial-gradient(ellipse_at_85%_75%,#0F4C6399,transparent_60%)]"
      />
      {!compact && <ParticleField />}

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        {eyebrow && (
          <p className="mb-5 font-semibold uppercase tracking-[0.18em] text-small text-teal-400">
            {eyebrow}
          </p>
        )}

        <h1
          className={`max-w-[19ch] font-extrabold text-white ${
            compact ? "text-h1" : "text-[2.75rem] leading-[1.08] sm:text-[3.5rem] lg:text-[4rem]"
          }`}
        >
          {headline}
        </h1>

        <p className="mt-6 max-w-[56ch] text-lg text-off-white/80">{subhead}</p>

        {(primaryCta || secondaryCta) && (
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            {primaryCta && (
              <Button asChild size="lg">
                <Link href={primaryCta.href}>{primaryCta.label}</Link>
              </Button>
            )}
            {secondaryCta && (
              <Button asChild size="lg" variant="onDark">
                <Link href={secondaryCta.href}>{secondaryCta.label}</Link>
              </Button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
