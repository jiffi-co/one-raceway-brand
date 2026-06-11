import React from "react";
import Nav from "../components/Nav";
import Hero from "../components/Hero";
import Card from "../components/Card";
import CTASection from "../components/CTASection";
import Footer from "../components/Footer";

/**
 * Reference landing page — proof the system holds together.
 * Rhythm: light page, dark hero, light content band, tarmac CTA band, tarmac footer.
 * Requires tailwind.preset.ts and styles/globals.css.
 */
export default function Landing() {
  return (
    <main className="bg-brandBgDefault min-h-screen">
      <Nav />
      <Hero />

      {/* Why One Raceway */}
      <section className="max-w-6xl mx-auto px-6 py-20 md:py-28">
        <p className="font-body font-semibold text-sm uppercase tracking-widest text-brandTextSecondary mb-3">
          The circuit
        </p>
        <h2 className="font-display font-normal text-4xl tracking-tight text-brandTextPrimary mb-4 max-w-2xl">
          Australia's only bi-directional circuit
        </h2>
        <p className="font-body font-light text-lg text-brandTextSecondary max-w-2xl mb-12">
          2.35 km of technical corners, undulating terrain and generous runoff —
          run both clockwise and anti-clockwise. The Wakefield and Shelley
          circuits each have their own character, and their own lap records.
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          <Card
            meta="Cars"
            title="1R Track Days"
            children="Any car, any driver. Build confidence quickly, push with clarity."
          />
          <Card
            meta="Bikes"
            title="1R Ride Days"
            children="Group-based riding for every level, with rider coaching available."
          />
          <Card
            meta="Skid pan"
            title="Skid Pan Events"
            children="Car control in a controlled, low-speed wet environment."
          />
        </div>
      </section>

      {/* Community band */}
      <section className="bg-brandBgSubtle">
        <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h3 className="font-display font-normal text-3xl tracking-tight text-brandTextPrimary mb-4">
              More than a circuit — a community
            </h3>
            <p className="font-body font-light text-base text-brandTextSecondary m-0">
              From seasoned pros to first-timers, everyone is part of the
              family. Racing true. Safety first, trophy second. No dickheads.
              All welcome.
            </p>
          </div>
          <div className="border-l-4 border-brandAccentDefault pl-6">
            <p className="font-display font-normal text-xl text-brandTextBrand m-0">
              "Where you learn to be more confident racing."
            </p>
          </div>
        </div>
      </section>

      <CTASection />
      <Footer />
    </main>
  );
}
