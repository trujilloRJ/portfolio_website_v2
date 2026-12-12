import React from "react";
import { EntryList, EntryRow } from "./Entry";

export default function Publications({ publications }) {
  return (
    <div className="mt-10">
      <EntryList>
        {publications.map(({ title, authors, publisher, link }, i) => (
          <EntryRow
            key={link}
            label={String(i + 1).padStart(2, "0")}
            title={title}
            subtitle={authors}
            href={link}
          >
            <span className="text-sm">{publisher}</span>
          </EntryRow>
        ))}
      </EntryList>
    </div>
  );
}
