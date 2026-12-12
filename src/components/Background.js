import React from "react";
import { EntryList, EntryRow } from "./Entry";

export default function Background({ background }) {
  return (
    <EntryList>
      {background.map(({ time, title, location, description }) => (
        <EntryRow key={`${time}-${title}`} label={time} title={title} subtitle={location}>
          {description}
        </EntryRow>
      ))}
    </EntryList>
  );
}
