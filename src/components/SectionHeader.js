import React from "react";

export default function SectionHeader({ label }) {
  return (
    <div className="flex items-center gap-3">
      <span className="h-2 w-2 bg-accent" aria-hidden="true" />
      <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">{label}</h2>
    </div>
  );
}
