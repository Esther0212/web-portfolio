"use client";

import {
  useEffect,
  useRef,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";

export type MainProps = ComponentPropsWithoutRef<"main"> & {
  children: ReactNode;
  padded?: boolean;
};

const revealSelector = [
  // Text
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "p",
  "blockquote",

  // Links, buttons, and tooltips
  "a",
  "button",
  "[data-tip]",

  // Cards and posters
  "article",
  "figure",
  "details",
  ".expandable-card",

  // About: photo and facts animate separately
  ".about-profile > .about-photo",
  ".about-profile > dl > div",

  // Education
  ".education-list > *",

  // Experience
  ".experience-preview > li",
  ".experience-company-rail",
  ".experience-role",

  // Technologies and chip groups
  ".chip-group",
  ".stack-chip-list",

  // Contact
  ".contact-field",
  ".contact-actions",
  ".contact-feedback",

  // Project scene carousel
  ".home-projects-coverflow",

  // Additional manually marked elements
  "[data-reveal]",

  // Sage portrait
  ".sage-portrait",
].join(", ");

export default function Main({
  children,
  padded = false,
  className = "",
  ...props
}: MainProps) {
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const main = mainRef.current;
    if (!main) return;

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");

    const registered = new Set<HTMLElement>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;

          const element = entry.target as HTMLElement;

          element.dataset.scrollReveal = "visible";
          observer.unobserve(element);
        }
      },
      {
        threshold: 0,
        rootMargin: "0px 0px -32px 0px",
      },
    );

    function registerElements() {
      if (!main || preference.matches) return;

      const candidates = Array.from(
        main.querySelectorAll<HTMLElement>(revealSelector),
      ).filter((element) => {
        if (element.closest(".home-scene, [data-reveal-skip], .sr-only")) {
          return false;
        }

        const portrait = element.closest(".sage-portrait");

        if (portrait && portrait.getAttribute("data-reveal-ready") !== "true") {
          return false;
        }

        return true;
      });

      const candidateSet = new Set(candidates);

      for (const element of candidates) {
        // Animate a card as one unit, without also animating
        // every heading and paragraph inside it.
        let parent = element.parentElement;
        let hasRevealParent = false;

        while (parent && parent !== main) {
          if (candidateSet.has(parent)) {
            hasRevealParent = true;
            break;
          }

          parent = parent.parentElement;
        }

        if (hasRevealParent || registered.has(element)) continue;

        registered.add(element);
        element.dataset.scrollReveal = "pending";
        observer.observe(element);
      }
    }

    function handlePreferenceChange() {
      if (preference.matches) {
        observer.disconnect();

        for (const element of registered) {
          element.dataset.scrollReveal = "visible";
        }
      } else {
        registerElements();
      }
    }

    registerElements();

    // Include content that appears later.
    const mutations = new MutationObserver(registerElements);

    mutations.observe(main, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["data-reveal-ready"],
    });

    preference.addEventListener("change", handlePreferenceChange);

    return () => {
      observer.disconnect();
      mutations.disconnect();
      preference.removeEventListener("change", handlePreferenceChange);

      for (const element of registered) {
        delete element.dataset.scrollReveal;
      }
    };
  }, []);

  return (
    <main
      {...props}
      ref={mainRef}
      className={`
        flex-1
        w-full min-w-0
        text-foreground
        bg-background
        ${padded ? "px-4 py-6 sm:px-6 lg:px-8" : ""}
        ${className}
      `}
    >
      {children}
    </main>
  );
}
