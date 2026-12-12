import React from "react";
import PixelSprite from "./pixel/PixelSprite";
import { CHIP } from "./pixel/sprites";

const SECTIONS = [
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "publications", label: "Publications" },
  { id: "contact", label: "Contact" },
];

export default function Nav() {
  return (
    <nav className="fixed inset-x-0 top-4 z-20 flex justify-center px-4">
      <div className="flex items-center gap-1 rounded-full border border-ink/10 bg-white/80 p-1.5 shadow-card backdrop-blur">
        <a href="#top" aria-label="Back to top" className="hidden px-2 sm:block">
          <PixelSprite {...CHIP} className="h-6 w-6" />
        </a>
        {SECTIONS.map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            className="rounded-full px-2 py-1 text-[13px] text-ink-muted transition-colors hover:bg-cream hover:text-ink sm:px-3 sm:text-sm"
          >
            {label}
          </a>
        ))}
      </div>
    </nav>
  );
}
