import React from "react";
import { EMAIL, HERO, LINKS } from "../content";
import IconLink from "./IconLink";
import PixelSprite from "./pixel/PixelSprite";
import { CHIP } from "./pixel/sprites";

export default function ContactMe() {
  return (
    <div className="mt-10">
      <div className="flex flex-col gap-6 rounded-2xl bg-white p-6 shadow-card md:flex-row md:items-center md:justify-between">
        <a
          href={`mailto:${EMAIL}`}
          className="text-base font-medium md:text-lg underline decoration-ink/20 underline-offset-4 hover:text-accent hover:decoration-accent"
        >
          {/* Allow a line break after "@" on narrow screens. */}
          {EMAIL.split("@")[0]}@<wbr />
          {EMAIL.split("@")[1]}
        </a>
        <div className="flex flex-wrap gap-2">
          {LINKS.map((link) => (
            <IconLink key={link.type} {...link} />
          ))}
        </div>
      </div>

      <footer className="mt-16 flex items-center justify-center gap-3 font-mono text-xs uppercase tracking-widest text-ink-muted">
        <PixelSprite {...CHIP} className="h-5 w-5" />
        {/* The prerendered HTML holds the build year; the browser may show a later one. */}
        <span suppressHydrationWarning>
          {HERO.name} · {new Date().getFullYear()}
        </span>
      </footer>
    </div>
  );
}
