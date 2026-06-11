import React from "react";
import Logo from "./Logo";

/**
 * Footer — Tarmac surface, stacked reversed logo, Montserrat link columns.
 */
type Props = {
  columns?: { heading: string; links: { label: string; href: string }[] }[];
};

export default function Footer({
  columns = [
    {
      heading: "Motorsport",
      links: [
        { label: "Track days", href: "/track-days" },
        { label: "Ride days", href: "/motorcycle-ride-days" },
        { label: "Private track hire", href: "/private-track-hire" },
        { label: "Licensing", href: "/licensing" },
      ],
    },
    {
      heading: "About",
      links: [
        { label: "Our story", href: "/about" },
        { label: "Track map", href: "/track-map" },
        { label: "Lap records", href: "/lap-records" },
        { label: "Noise compliance", href: "/noise-compliance" },
      ],
    },
    {
      heading: "Get involved",
      links: [
        { label: "Membership", href: "/membership" },
        { label: "Partnership", href: "/partners" },
        { label: "Volunteer", href: "/volunteer" },
        { label: "Contact", href: "/contact" },
      ],
    },
  ],
}: Props) {
  return (
    <footer
      data-brand-mode="dark"
      className="bg-brandBgDark text-brandTextPrimary"
    >
      <div className="max-w-6xl mx-auto px-6 py-16 grid grid-cols-2 md:grid-cols-4 gap-10">
        <div className="col-span-2 md:col-span-1">
          <Logo kind="stacked" on="dark" height={96} />
          <p className="font-body font-light text-sm text-brandTextMuted mt-6">
            4770 Braidwood Rd,
            <br />
            Tirrannaville NSW 2580
          </p>
        </div>
        {columns.map((col) => (
          <div key={col.heading}>
            <h6 className="font-display font-normal text-sm uppercase tracking-wide text-brandTextSecondary mb-4">
              {col.heading}
            </h6>
            <ul className="list-none m-0 p-0 space-y-2">
              {col.links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="font-body font-light text-sm text-brandTextPrimary no-underline hover:text-brandTextSecondary"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-brandBorderSubtle">
        <div className="max-w-6xl mx-auto px-6 py-6 flex flex-wrap justify-between gap-4">
          <p className="font-body font-light text-xs text-brandTextMuted m-0">
            © {new Date().getFullYear()} One Raceway
          </p>
          <p className="font-body font-light text-xs text-brandTextMuted m-0">
            The new home of racing
          </p>
        </div>
      </div>
    </footer>
  );
}
