import React from "react";

/**
 * The One — One Raceway's supporting graphic. It represents crossing the line
 * first AND the unity of the One Raceway family. Unlike the logo, The One may
 * be used partially: crop it off an edge, run it huge behind content, or use
 * it to clip an image. Keep it orange wherever possible.
 *
 * Variants (in /illustrations/the-one/svg):
 *  - orange                       flat orange, any surface that contrasts
 *  - orange-one-border            orange + dark blue keyline (light surfaces)
 *  - orange-one-border-on-dark    orange + white keyline (dark surfaces)
 *  - orange-two-borders           orange + light blue + dark blue (light surfaces)
 *  - orange-two-borders-on-dark   orange + light blue + white (dark surfaces)
 *  - black / white                mono fallbacks
 */
type Props = {
  variant?:
    | "orange"
    | "orange-one-border"
    | "orange-one-border-on-dark"
    | "orange-two-borders"
    | "orange-two-borders-on-dark"
    | "black"
    | "white";
  /** Height in px; The One is usually oversized and cropped. */
  height?: number;
  className?: string;
  assetBase?: string;
};

export default function TheOne({
  variant = "orange-two-borders",
  height = 480,
  className = "",
  assetBase = "/illustrations/the-one/svg",
}: Props) {
  return (
    <img
      src={`${assetBase}/the-one-${variant}.svg`}
      alt=""
      aria-hidden="true"
      style={{ height, width: "auto" }}
      className={`pointer-events-none select-none ${className}`}
    />
  );
}
