"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  ArrowSquareOutIcon,
  CaretLeftIcon,
  CaretRightIcon,
} from "@phosphor-icons/react";

import ProjectCover from "@/components/ui/project-cover";
import { getButtonStyles } from "@/components/ui/button";
import type { Project } from "@/data/projects";

const categories = [
  { id: "publication", label: "Publication" },
  { id: "software", label: "Software" },
  { id: "production", label: "Production" },
] as const;

const motionQuery = "(prefers-reduced-motion: reduce)";
const wrap = (value: number) => ((value % 3) + 3) % 3;

function subscribeToMotion(callback: () => void) {
  const query = window.matchMedia(motionQuery);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

function getMotionPreference() {
  return window.matchMedia(motionQuery).matches;
}

function getServerMotionPreference() {
  return false;
}

function formatDate(date?: string) {
  if (!date) return "";

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}

export default function ProjectsPreview({ items }: { items: Project[] }) {
  // The track starts with Software in the center.
  const [trackCenter, setTrackCenter] = useState(1);
  const [destination, setDestination] = useState(1);
  const [moving, setMoving] = useState(false);
  const movingRef = useRef(false);

  const [slide, setSlide] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  const gesture = useRef<{
    id: number;
    x: number;
    y: number;
  } | null>(null);

  const suppressClick = useRef(false);

  const reducedMotion = useSyncExternalStore(
    subscribeToMotion,
    getMotionPreference,
    getServerMotionPreference,
  );

  const groups = categories.map((category) => ({
    ...category,
    projects: items.filter((project) => project.category === category.id),
  }));

  const spotlight = wrap(destination);

  // Three visible cards, plus one offscreen copy on each side.
  const positions = Array.from(
    { length: 5 },
    (_, index) => trackCenter + index - 2,
  );

  const hasMultipleSlides = groups.some((group) => group.projects.length > 1);

  const autoPlay =
    hasMultipleSlides && !hovered && !focused && !moving && !reducedMotion;

  useEffect(() => {
    if (!autoPlay) return;

    const interval = window.setInterval(() => {
      if (!document.hidden) {
        setSlide((current) => current + 1);
      }
    }, 5000);

    return () => window.clearInterval(interval);
  }, [autoPlay]);

  function moveSpotlight(direction: number) {
    if (movingRef.current) return;

    movingRef.current = true;
    setMoving(true);
    setDestination((current) => current + direction);
  }

  function selectCategory(index: number) {
    const difference = wrap(index - spotlight);

    if (difference === 0) return;

    moveSpotlight(difference === 1 ? 1 : -1);
  }

  function finishMovement() {
    if (!movingRef.current) return;

    // Rebuild only the offscreen ends. Visible cards keep their positions.
    setTrackCenter(destination);
    movingRef.current = false;
    setMoving(false);
  }

  return (
    <div className="home-projects-showcase">
      <div
        className="home-projects-coverflow"
        role="region"
        aria-roledescription="carousel"
        aria-label="Project categories"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => {
          setHovered(false);
          gesture.current = null;
        }}
        onFocusCapture={() => setFocused(true)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            setFocused(false);
          }
        }}
        onDragStart={(event) => event.preventDefault()}
        onPointerDown={(event) => {
          if (!event.isPrimary || event.button !== 0) return;

          suppressClick.current = false;
          gesture.current = {
            id: event.pointerId,
            x: event.clientX,
            y: event.clientY,
          };
        }}
        onPointerUp={(event) => {
          const start = gesture.current;
          gesture.current = null;

          if (!start || start.id !== event.pointerId) return;

          const dx = event.clientX - start.x;
          const dy = event.clientY - start.y;

          if (Math.abs(dx) < 40 || Math.abs(dx) <= Math.abs(dy)) {
            return;
          }

          suppressClick.current = true;
          event.preventDefault();
          moveSpotlight(dx < 0 ? 1 : -1);
        }}
        onPointerCancel={() => {
          gesture.current = null;
        }}
        onClickCapture={(event) => {
          if (!suppressClick.current) return;

          suppressClick.current = false;
          event.preventDefault();
          event.stopPropagation();
        }}
      >
        {positions.map((position) => {
          const group = groups[wrap(position)];
          const offset = position - destination;
          const offscreen = Math.abs(offset) > 1;

          const index = group.projects.length
            ? slide % group.projects.length
            : 0;

          const project = group.projects[index];

          return (
            <motion.section
              key={position}
              className="home-projects-column"
              aria-label={`${group.label} previews`}
              aria-hidden={offscreen}
              inert={offscreen}
              initial={false}
              animate={{
                x: `${offset * 85}%`,
                rotateY: offset < 0 ? 40 : offset > 0 ? -40 : 0,
                originX: offset < 0 ? 0 : offset > 0 ? 1 : 0.5,
              }}
              transition={{
                duration: reducedMotion ? 0 : 0.5,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{
                zIndex: offset === 0 ? 3 : offscreen ? 0 : 2,
              }}
              onAnimationComplete={
                position === trackCenter ? finishMovement : undefined
              }
            >
              <article className="home-projects-slide">
                {project ? (
                  <div key={project.id} className="home-projects-slide-frame">
                    <ProjectCover
                      title={project.title}
                      video={project.video}
                      poster={project.poster}
                    />

                    <div className="home-projects-slide-body">
                      <p className="text-eyebrow">{group.label}</p>

                      <h3 className="home-projects-slide-title">
                        <Link
                          href={`/projects#${project.id}`}
                          className="transition-standard hover:text-primary"
                        >
                          {group.id === "software"
                            ? project.title
                            : formatDate(project.date) || project.title}
                        </Link>
                      </h3>

                      <Link
                        href={`/projects#${project.id}`}
                        className={`${getButtonStyles("secondary")} home-projects-slide-link`}
                      >
                        View project
                        <ArrowSquareOutIcon size={18} aria-hidden="true" />
                      </Link>

                      <p className="text-caption mt-3">
                        <span className="sr-only">{group.label} preview </span>
                        {index + 1} / {group.projects.length}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="home-projects-empty">
                    <p className="text-eyebrow">{group.label}</p>
                    <p className="text-caption mt-3">Coming soon</p>
                  </div>
                )}
              </article>
            </motion.section>
          );
        })}
      </div>

      <nav
        className="home-projects-pagination"
        aria-label="Choose spotlight category"
      >
        <button
          type="button"
          onClick={() => moveSpotlight(-1)}
          disabled={moving}
          aria-label="Previous category"
          className={`${getButtonStyles("secondary")} home-projects-arrow`}
        >
          <CaretLeftIcon size={18} aria-hidden="true" />
        </button>

        <div className="home-projects-pages">
          {categories.map((category, index) => (
            <button
              key={category.id}
              type="button"
              onClick={() => selectCategory(index)}
              disabled={moving}
              aria-pressed={spotlight === index}
              aria-label={`Spotlight ${category.label}`}
              className="home-projects-page"
            >
              <span className="home-projects-page-dot" aria-hidden="true" />
              {category.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => moveSpotlight(1)}
          disabled={moving}
          aria-label="Next category"
          className={`${getButtonStyles("secondary")} home-projects-arrow`}
        >
          <CaretRightIcon size={18} aria-hidden="true" />
        </button>
      </nav>

      <p className="sr-only" role="status">
        {categories[spotlight].label} is in the spotlight.
      </p>
    </div>
  );
}
