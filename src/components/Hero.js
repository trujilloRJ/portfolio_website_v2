import React from "react";
import { HERO, LINKS } from "../content";
import Highlight from "./Highlight";
import IconLink from "./IconLink";

export default function Hero() {
  return (
    <div className="pt-10 text-center">
      <div className="flex flex-col items-center gap-3">
        <div className="group relative h-28 w-28">
          <img
            src={process.env.PUBLIC_URL + HERO.photo}
            alt={HERO.name}
            width={112}
            height={112}
            className="h-full w-full object-cover"
          />
          <img
            src={process.env.PUBLIC_URL + HERO.photoHover}
            alt=""
            width={112}
            height={112}
            className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
        </div>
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
