import React from "react";
import Button from "./Button";
import TheOne from "./TheOne";

/**
 * Hero — dark-blue surface, Goldman Bold headline, The One cropped off the
 * right edge for motion. Headline stays short; the circuit does the talking.
 */
type Props = {
  kicker?: string;
  title?: string;
  subtitle?: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
};

export default function Hero({
  kicker = "Goulburn, NSW",
  title = "The new home of racing",
  subtitle = "Australia's only bi-directional circuit. Two directions, one family — from first track day to lap record.",
  primaryCta = { label: "See the calendar", href: "/calendar" },
  secondaryCta = { label: "Book a track day", href: "/track-days" },
}: Props) {
  return (
    <section
      data-brand-mode="dark"
      className="relative overflow-hidden bg-brandBgBrand text-brandTextPrimary"
    >
      {/* The One, oversized and cropped — partial use is encouraged */}
      <div className="absolute -right-24 -top-16 opacity-90 hidden md:block">
        <TheOne variant="orange-two-borders-on-dark" height={560} />
      </div>

      <div className="relative max-w-6xl mx-auto px-6 py-24 md:py-32">
        <p className="font-body font-semibold text-sm uppercase tracking-widest text-brandTextSecondary mb-4">
          {kicker}
        </p>
        <h1 className="font-display font-bold text-5xl md:text-7xl leading-tight tracking-tight max-w-3xl mb-6">
          {title}
        </h1>
        <p className="font-body font-light text-lg md:text-xl leading-relaxed text-brandTextSecondary max-w-2xl mb-10">
          {subtitle}
        </p>
        <div className="flex flex-wrap gap-4">
          <Button href={primaryCta.href}>{primaryCta.label}</Button>
          <Button href={secondaryCta.href} variant="outline">
            {secondaryCta.label}
          </Button>
        </div>
      </div>

      {/* Orange speed line along the base */}
      <div className="h-1.5 bg-brandAccentDefault" />
    </section>
  );
}
