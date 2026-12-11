"use client";

import { motion } from "motion/react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

import ProjectCover from "@/components/ui/project-cover";
import SegmentedControl from "@/components/ui/segmented-control";
import DotPagination from "@/components/ui/dot-pagination";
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

  const [slides, setSlides] = useState<Record<Project["category"], number>>({
    publication: 0,
    software: 0,
    production: 0,
  });
  const [slideDirections, setSlideDirections] = useState<
    Record<Project["category"], number>
  >({
    publication: 1,
    software: 1,
    production: 1,
  });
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

  const activeCategory = categories[spotlight].id;
  const activeProjectCount = groups[spotlight].projects.length;
  const hasMultipleSlides = activeProjectCount > 1;

  const autoPlay =
    hasMultipleSlides && !hovered && !focused && !moving && !reducedMotion;

  useEffect(() => {
    if (!autoPlay || activeProjectCount < 2) return;

    const interval = window.setInterval(() => {
      if (document.hidden) return;

      setSlideDirections((current) => ({
        ...current,
        [activeCategory]: 1,
      }));

      setSlides((current) => ({
        ...current,
        [activeCategory]: (current[activeCategory] + 1) % activeProjectCount,
      }));
    }, 5000);

    return () => window.clearInterval(interval);
  }, [autoPlay, activeCategory, activeProjectCount]);

  function changeProject(direction: number) {
    if (movingRef.current || activeProjectCount < 2) return;

    setSlideDirections((current) => ({
      ...current,
      [activeCategory]: direction,
    }));

    setSlides((current) => ({
      ...current,
      [activeCategory]:
        (current[activeCategory] + direction + activeProjectCount) %
        activeProjectCount,
    }));
  }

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
          changeProject(dx < 0 ? 1 : -1);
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
            ? slides[group.id] % group.projects.length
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
                x: `${offset * 60}%`,
                rotateY: offset < 0 ? 40 : offset > 0 ? -40 : 0,
                originX: offset < 0 ? 0 : offset > 0 ? 1 : 0.5,
              }}
              transition={{
                duration: reducedMotion ? 0 : 0.5,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{
                zIndex: offset === 0 ? 3 : offscreen ? 0 : 2,
                opacity: offscreen && !moving ? 0 : 1,
                pointerEvents: offscreen ? "none" : "auto",
              }}
              onAnimationComplete={
                position === trackCenter ? finishMovement : undefined
              }
            >
              <article className="home-projects-slide">
                {project ? (
                  <div key={project.id} className="home-projects-slide-frame">
                    <ProjectCover
                      href={`/projects#${project.id}`}
                      title={project.title}
                      video={project.previewVideo ?? project.video}
                      poster={project.previewPoster ?? project.poster}
                    />

                    <div className="home-projects-slide-body">
                      <p className="text-eyebrow">{group.label}</p>

                      <h3 className="home-projects-slide-title">
                        {group.id === "software"
                          ? project.title
                          : formatDate(project.date) || project.title}
                      </h3>

                      <DotPagination
                        count={group.projects.length}
                        current={index}
                        direction={slideDirections[group.id]}
                        label={`${group.label} previews`}
                        className="mt-3"
                        onChange={(projectIndex) => {
                          setSlideDirections((current) => ({
                            ...current,
                            [group.id]: projectIndex < index ? -1 : 1,
                          }));

                          setSlides((current) => ({
                            ...current,
                            [group.id]: projectIndex,
                          }));
                        }}
                      />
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
        <SegmentedControl
          label="Project category"
          options={categories.map((category) => category.label)}
          value={categories[spotlight].label}
          onChange={(label) => {
            const index = categories.findIndex(
              (category) => category.label === label,
            );

            selectCategory(index);
          }}
        />
      </nav>

      <p className="sr-only" role="status">
        {categories[spotlight].label} is in the spotlight.
      </p>
    </div>
  );
}
