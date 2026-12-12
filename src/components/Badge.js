import React from "react";

export default function Badge({ label }) {
  return (
    <span className="rounded-md border border-ink/10 bg-cream px-2 py-0.5 font-mono text-xs text-ink">
      {label.replace("_", "-")}
    </span>
  );
}
