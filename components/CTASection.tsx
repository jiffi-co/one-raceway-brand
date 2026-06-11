import React from "react";
import Button from "./Button";

/**
 * Call-to-action band. Tarmac surface, orange speed-cut accent, Goldman headline.
 * CTAs are Goldman Bold ALL CAPS — the Button component handles that.
 */
type Props = {
  title?: string;
  body?: string;
  cta?: { label: string; href: string };
};

export default function CTASection({
  title = "Get on track",
  body = "Track days, ride days, skid pan and training — every week, both directions. Everyone starts somewhere; most people never stop.",
  cta = { label: "See full calendar", href: "/calendar" },
}: Props) {
  return (
    <section
      data-brand-mode="dark"
      className="relative overflow-hidden bg-brandBgDark text-brandTextPrimary"
    >
      {/* speed-cut highlight */}
      <div
        className="absolute left-0 top-0 h-full w-2 md:w-3 bg-brandAccentDefault"
        style={{ transform: "skewX(var(--shape-skew))", transformOrigin: "top" }}
        aria-hidden="true"
      />
      <div className="max-w-6xl mx-auto px-6 py-16 md:py-20 flex flex-col md:flex-row md:items-center gap-8">
        <div className="flex-1">
          <h2 className="font-display font-bold text-3xl md:text-4xl tracking-tight mb-3">
            {title}
          </h2>
          <p className="font-body font-light text-base md:text-lg text-brandTextSecondary max-w-xl m-0">
            {body}
          </p>
        </div>
        <Button href={cta.href} size="lg">
          {cta.label}
        </Button>
      </div>
    </section>
  );
}
