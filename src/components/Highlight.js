import React from "react";

const BACKGROUNDS = {
  sky: "bg-sky-soft",
  sage: "bg-sage-soft",
  apricot: "bg-apricot-soft",
};

// A marker-pen highlight behind a few words. Wraps cleanly over line breaks.
export default function Highlight({ color, children }) {
  return <mark className={`${BACKGROUNDS[color]} box-decoration-clone px-1 text-ink`}>{children}</mark>;
}
