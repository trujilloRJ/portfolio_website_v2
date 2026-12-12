import React from "react";
import Badge from "./Badge";

export default function LanguageRow({ language }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="w-14 font-mono text-[11px] uppercase tracking-widest text-ink-faint">{language.name}</span>
      {language.libraries.map((library) => (
        <Badge key={library} label={library} />
      ))}
    </div>
  );
}
