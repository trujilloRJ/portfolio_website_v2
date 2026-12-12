import React from "react";
import { BsGithub, BsLinkedin } from "react-icons/bs";
import { FaBlogger } from "react-icons/fa";
import { TbWorld } from "react-icons/tb";

const ICONS = {
  github: BsGithub,
  linkedin: BsLinkedin,
  blog: FaBlogger,
  website: TbWorld,
};

// An external link shown as a small pill with the icon for its type.
export default function IconLink({ type, url }) {
  const Icon = ICONS[type];
  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white px-3 py-1.5 text-sm text-ink transition-colors hover:border-ink/30 hover:bg-cream-deep"
    >
      <Icon aria-hidden="true" />
      <span>{type}</span>
    </a>
  );
}
