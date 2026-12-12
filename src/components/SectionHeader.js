import React from "react";

export default function SectionHeader({ label }) {
  return (
    <div className="flex items-center gap-3">
      <span className="h-2 w-2 bg-accent" aria-hidden="true" />
      <h2 className="font-serif text-4xl md:text-5xl leading-none">{label}</h2>
    </div>
  );
}
