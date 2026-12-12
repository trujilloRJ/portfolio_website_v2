import React from "react";

export default function Section({ children }) {
  return (
    <section className="px-6">
      <div className="max-w-screen-lg mx-auto py-16 md:py-24">{children}</div>
    </section>
  );
}
