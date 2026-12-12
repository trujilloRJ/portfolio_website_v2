import React from "react";
import PCard from "./PCard";

export default function Projects({ projects }) {
  return (
    <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
      {projects.map((project) => (
        <PCard key={project.name} {...project} />
      ))}
    </div>
  );
}
