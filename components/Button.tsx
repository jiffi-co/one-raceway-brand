import React from "react";

/**
 * One Raceway button. CTAs are Goldman Bold, ALL CAPS (Style Guide 2023.1).
 * - primary:   orange fill + Tarmac text (6.78:1 — AA). Never put white text on orange (2.91:1).
 * - secondary: Dark Blue fill + white text (14.76:1).
 * - outline:   transparent with Tarmac border; flips to white on dark surfaces via tokens.
 */
type Props = {
  children?: React.ReactNode;
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  href?: string;
  onClick?: () => void;
  className?: string;
};

const base =
  "inline-flex items-center justify-center font-display font-bold uppercase tracking-wide " +
  "rounded-none transition-colors duration-150 cursor-pointer select-none";

const variants: Record<string, string> = {
  primary:
    "bg-brandCtaBg text-brandCtaText hover:brightness-110 active:brightness-95",
  secondary:
    "bg-brandBgBrand text-brandTextInverse hover:brightness-125 active:brightness-100",
  outline:
    "bg-transparent text-brandTextPrimary border-2 border-current hover:bg-brandBgSubtle",
};

const sizes: Record<string, string> = {
  sm: "text-xs px-4 py-2 gap-2",
  md: "text-sm px-6 py-3 gap-2",
  lg: "text-base px-8 py-4 gap-3",
};

export default function Button({
  children = "Book now",
  variant = "primary",
  size = "md",
  href,
  onClick,
  className = "",
}: Props) {
  const cls = `${base} ${variants[variant]} ${sizes[size]} ${className}`;
  if (href) {
    return (
      <a href={href} className={cls}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} className={cls}>
      {children}
    </button>
  );
}
