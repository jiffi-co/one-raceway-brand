import React from "react";

/**
 * One Raceway logo. Picks the correct file for the background — never recolour,
 * stretch, shadow or composite the artwork (Style Guide 2023.1).
 *
 * Variant order of preference: colour → colour-reverse → white/black (only when
 * colour is not practical). Full-colour logos must NOT sit on orange or light blue.
 * The icon is for social/web channels and select signage only.
 *
 * Minimum heights: primary/stacked 50px, icon 30px. Clear space: the height of
 * the O in ONE (primary), the width of the O (stacked), 50% of icon height (icon).
 */
type Props = {
  kind?: "primary" | "stacked" | "icon";
  /** Surface the logo sits on. light → colour, dark → colour-reverse. */
  on?: "light" | "dark";
  /** Force the mono fallbacks when colour is not practical. */
  mono?: "white" | "black";
  height?: number;
  className?: string;
  /** Base path to the logo assets. */
  assetBase?: string;
};

export default function Logo({
  kind = "primary",
  on = "light",
  mono,
  height = kind === "icon" ? 40 : 56,
  className = "",
  assetBase = "/logo/svg",
}: Props) {
  const variant = mono ?? (on === "dark" ? "colour-reverse" : "colour");
  const src = `${assetBase}/logo-${kind}-${variant}.svg`;
  const minHeight = kind === "icon" ? 30 : 50;
  return (
    <img
      src={src}
      alt="One Raceway"
      height={Math.max(height, minHeight)}
      style={{ height: Math.max(height, minHeight), width: "auto" }}
      className={className}
    />
  );
}
