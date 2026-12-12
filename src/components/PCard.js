import React from "react";
import IconLink from "./IconLink";
import LanguageRow from "./LanguageRow";

export default function PCard({ name, desc, languages, links }) {
  return (
    <article className="flex flex-col rounded-2xl bg-white p-6 shadow-card">
      <h3 className="text-lg font-semibold leading-snug">{name}</h3>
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
    </article>
  );
}
