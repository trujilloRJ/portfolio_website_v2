import React from "react";
import { EntryList, EntryRow } from "./Entry";

function NowLabel({ time }) {
  return (
    <>
      <span className="mb-2 flex items-center gap-2 text-accent-soft">
        <span className="h-2 w-2 bg-accent motion-safe:animate-blink" aria-hidden="true" />
        Now
      </span>
      {time}
    </>
  );
}

const toRow = ({ time, title, location, description }, extra = {}) => (
  <EntryRow key={`${time}-${title}`} label={time} title={title} subtitle={location} {...extra}>
    {description}
  </EntryRow>
);

// The current role is shown first in its own dark card; past roles follow in a list.
export default function Background({ background }) {
  const current = background.filter((entry) => entry.current);
  const past = background.filter((entry) => !entry.current);
  return (
    <div className="mt-10 space-y-6">
      {current.length > 0 && (
        <ol className="rounded-2xl bg-ink px-6 shadow-card">
          {current.map((entry) => toRow(entry, { tone: "dark", label: <NowLabel time={entry.time} /> }))}
        </ol>
      )}
      <EntryList>{past.map((entry) => toRow(entry))}</EntryList>
    </div>
  );
}
