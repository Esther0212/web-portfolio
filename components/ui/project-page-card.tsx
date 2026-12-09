"use client";

import { useId, useState, type ReactNode } from "react";
import { PlusIcon } from "@phosphor-icons/react";

type ProjectPageCardProps = {
  id: string;
  title: string;
  image?: ReactNode;
  children: ReactNode;
  className?: string;
};

export default function ProjectPageCard({
  id,
  title,
  image,
  children,
  className = "",
}: ProjectPageCardProps) {
  const [expanded, setExpanded] = useState(false);
  const contentId = useId();

  function toggle() {
    setExpanded((current) => !current);
  }

  return (
    <article
      id={id}
      className={`
        min-w-0 overflow-hidden
        rounded-[var(--radius)] border border-border
        bg-card text-card-foreground
        project-page-card
        ${className}
      `}
      data-expanded={expanded}
    >
      {image && (
        <div
          className="project-page-card-cover"
          onClickCapture={(event) => {
            // The cover opens the card instead of toggling video playback.
            event.preventDefault();
            event.stopPropagation();
            toggle();
          }}
        >
          {image}
        </div>
      )}

      <div className="project-page-card-content">
        <h3 className="text-lg font-semibold tracking-normal">
          <button
  type="button"
  className="project-page-card-toggle"
  aria-expanded={expanded}
  aria-controls={contentId}
  onClick={toggle}
>
  <span>{title}</span>

  <span className="project-page-card-icon" aria-hidden="true">
    <PlusIcon size={20} />
  </span>

  <span className="sr-only">
    {expanded ? ": hide details" : ": show details"}
  </span>
</button>
        </h3>

        <div id={contentId} hidden={!expanded}>
          {children}
        </div>
      </div>
    </article>
  );
}