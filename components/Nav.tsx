import React from "react";
import Logo from "./Logo";
import Button from "./Button";

/**
 * Site navigation. White surface, primary colour logo, Montserrat links,
 * orange CTA on the right. On dark surfaces switch the logo to colour-reverse.
 */
type Props = {
  links?: { label: string; href: string }[];
  cta?: { label: string; href: string };
};

export default function Nav({
  links = [
    { label: "Calendar", href: "/calendar" },
    { label: "Motorsport", href: "/track-days" },
    { label: "Training", href: "/driver-training" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  cta = { label: "Shop", href: "https://shop.oneraceway.com.au" },
}: Props) {
  return (
    <header className="bg-brandBgDefault border-b border-brandBorderSubtle">
      <nav className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between gap-8">
        <a href="/" aria-label="One Raceway home" className="shrink-0">
          <Logo kind="primary" on="light" height={50} />
        </a>
        <ul className="hidden md:flex items-center gap-8 list-none m-0 p-0">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="font-body font-normal text-sm text-brandTextPrimary no-underline hover:text-brandTextBrand"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <Button href={cta.href} size="sm">
          {cta.label}
        </Button>
      </nav>
    </header>
  );
}
