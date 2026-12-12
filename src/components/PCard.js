import React from "react";
import IconLink from "./IconLink";
import LanguageRow from "./LanguageRow";
import PixelSprite from "./pixel/PixelSprite";
import { BELL_CURVE, CAMERA, RADAR_SCOPE } from "./pixel/sprites";

// Each project topic has a color band, a text color and a pixel icon.
const TOPICS = {
  perception: { label: "Perception", band: "bg-sky", text: "text-sky-deep", icon: CAMERA },
  estimation: { label: "Estimation", band: "bg-sage", text: "text-sage-deep", icon: BELL_CURVE },
  radar: { label: "Radar", band: "bg-apricot", text: "text-apricot-deep", icon: RADAR_SCOPE },
};

export default function PCard({ name, topic, desc, languages, links }) {
  const style = TOPICS[topic];
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border-2 border-transparent bg-white shadow-card transition duration-150 hover:border-ink hover:shadow-pixel motion-safe:hover:-translate-x-1 motion-safe:hover:-translate-y-1">
      <div className={`h-2 ${style.band}`} />
      <div className="flex flex-1 flex-col p-6">
        <div className={`flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest ${style.text}`}>
          <PixelSprite {...style.icon} className="h-4 w-auto" />
          {style.label}
        </div>
        <h3 className="mt-3 text-lg font-semibold leading-snug">{name}</h3>
        <p className="mt-3 text-ink-muted">{desc}</p>

        <div className="mt-6 space-y-2 border-t border-ink/10 pt-4">
          {languages.map((language) => (
            <LanguageRow key={language.name} language={language} />
          ))}
        </div>

        <div className="mt-auto flex flex-wrap gap-2 pt-6">
          {links.map((link) => (
            <IconLink key={link.type} {...link} />
          ))}
        </div>
      </div>
    </article>
  );
}
