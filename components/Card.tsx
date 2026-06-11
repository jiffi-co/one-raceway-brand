import React from "react";

/**
 * Content/event card. Square corners, thin border, orange accent rule on hover.
 * Imagery should follow brand/photography.md: relevant, racey, real.
 */
type Props = {
  title?: string;
  meta?: string;
  children?: React.ReactNode;
  image?: string;
  href?: string;
  className?: string;
};

export default function Card({
  title = "1R Track Day",
  meta = "Shelley Circuit",
  children = "A mixture of technical corners, undulating terrain and generous runoff areas.",
  image,
  href = "#",
  className = "",
}: Props) {
  return (
    <a
      href={href}
      className={`group block bg-brandBgDefault border border-brandBorderDefault rounded-none overflow-hidden no-underline ${className}`}
    >
      {image && (
        <div className="aspect-video overflow-hidden">
          <img
            src={image}
            alt=""
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      )}
      <div className="p-6 border-t-4 border-transparent group-hover:border-brandAccentDefault transition-colors">
        <p className="font-body font-semibold text-xs uppercase tracking-widest text-brandTextSecondary mb-2">
          {meta}
        </p>
        <h3 className="font-display font-normal text-2xl leading-tight tracking-tight text-brandTextPrimary mb-3">
          {title}
        </h3>
        <p className="font-body font-light text-sm leading-relaxed text-brandTextSecondary m-0">
          {children}
        </p>
      </div>
    </a>
  );
}
