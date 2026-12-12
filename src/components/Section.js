import React from "react";

export default function Section({ id, children }) {
  return (
    <section id={id} className="scroll-mt-16 px-6">
      <div className="max-w-screen-lg mx-auto py-16 md:py-24">{children}</div>
    </section>
  );
}
