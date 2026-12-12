import React from "react";
import { HERO, LINKS } from "../content";
import Highlight from "./Highlight";
import IconLink from "./IconLink";
import PixelAvatar from "./pixel/PixelAvatar";

export default function Hero() {
  return (
    <div className="pt-10 text-center">
      <div className="flex flex-col items-center gap-3">
        <PixelAvatar
          src={process.env.PUBLIC_URL + HERO.photo}
          alt={HERO.name}
          resolution={24}
          focus={[0.47, 0.38]}
          zoom={2.2}
          className="h-20 w-20 border-2 border-ink shadow-pixel"
        />
        <div>
          <div className="font-medium">{HERO.name}</div>
          <div className="font-mono text-xs uppercase tracking-widest text-ink-muted">{HERO.title}</div>
        </div>
      </div>

      <h1 className="mx-auto mt-10 max-w-3xl font-serif text-5xl leading-[1.05] md:text-7xl">
        {HERO.heading} <em className="text-accent">{HERO.headingAccent}</em>
      </h1>
      <p className="mx-auto mt-5 max-w-xl text-lg text-ink-muted">
        {HERO.intro.map((part, i) =>
          typeof part === "string" ? (
            part
          ) : (
            <Highlight key={i} color={part.color}>
              {part.text}
            </Highlight>
          )
        )}
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        {LINKS.map((link) => (
          <IconLink key={link.type} {...link} />
        ))}
      </div>
    </div>
  );
}
