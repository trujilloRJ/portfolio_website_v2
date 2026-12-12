import React from "react";

// A white card that holds EntryRows, separated by thin dividers.
export function EntryList({ children }) {
  return (
    <ol className="mt-10 divide-y divide-ink/10 rounded-2xl bg-white px-6 shadow-card">{children}</ol>
  );
}

// One row: a monospace label on the left (a date or a number), then a title,
// an optional subtitle and body text. With `href`, the title is an external link.
export function EntryRow({ label, title, subtitle, href, children }) {
  return (
    <li className="grid gap-1 py-6 md:grid-cols-[11rem_1fr] md:gap-6">
      <div className="pt-0.5 font-mono text-xs uppercase tracking-widest text-ink-faint">{label}</div>
      <div>
        <h3 className="font-semibold leading-snug">
          {href ? (
            <a href={href} target="_blank" rel="noreferrer" className="hover:text-accent">
              {title} <span aria-hidden="true">↗</span>
            </a>
          ) : (
            title
          )}
        </h3>
        {subtitle && <div className="mt-1 text-sm text-ink-muted">{subtitle}</div>}
        {children && <div className="mt-3 text-ink-muted">{children}</div>}
      </div>
    </li>
  );
}
