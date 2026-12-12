import React from "react";

const TONES = {
  light: { label: "text-ink-faint", title: "text-ink", muted: "text-ink-muted" },
  dark: { label: "text-cream/70", title: "text-cream", muted: "text-cream/80" },
};

// A white card that holds EntryRows, separated by thin dividers.
export function EntryList({ children }) {
  return <ol className="divide-y divide-ink/10 rounded-2xl bg-white px-6 shadow-card">{children}</ol>;
}

// One row: a monospace label on the left (a date or a number), then a title,
// an optional subtitle and body text. With `href`, the title is an external link.
// `tone="dark"` is for rows on an ink background.
export function EntryRow({ label, title, subtitle, href, tone = "light", children }) {
  const colors = TONES[tone];
  return (
    <li className="grid gap-1 py-6 md:grid-cols-[11rem_1fr] md:gap-6">
      <div className={`pt-0.5 font-mono text-xs uppercase tracking-widest ${colors.label}`}>{label}</div>
      <div>
        <h3 className={`font-semibold leading-snug ${colors.title}`}>
          {href ? (
            <a href={href} target="_blank" rel="noreferrer" className="hover:text-accent">
              {title} <span aria-hidden="true">↗</span>
            </a>
          ) : (
            title
          )}
        </h3>
        {subtitle && <div className={`mt-1 text-sm ${colors.muted}`}>{subtitle}</div>}
        {children && <div className={`mt-3 ${colors.muted}`}>{children}</div>}
      </div>
    </li>
  );
}
