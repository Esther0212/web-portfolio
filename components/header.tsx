"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";

import {
  motion,
  useScroll,
  useMotionValueEvent,
  useReducedMotion,
} from "motion/react";

import Tooltip from "@/components/ui/tooltip";
import { SidebarSimpleIcon, LineVerticalIcon } from "@phosphor-icons/react";

import { usePathname } from "next/navigation";

export type HeaderProps = ComponentPropsWithoutRef<"header"> & {
  children?: ReactNode;
  title?: ReactNode;
  actions?: ReactNode;
  drawerId?: string;
  sidebarExpanded?: boolean;
  onToggleSidebar?: () => void;
};

function subscribeToNavigation(callback: () => void) {
  const events = [
    "hashchange",
    "popstate",
    "portfolio:navigate",
    "portfolio:home",
  ];

  events.forEach((event) => window.addEventListener(event, callback));

  return () => {
    events.forEach((event) => window.removeEventListener(event, callback));
  };
}

function getHash() {
  return window.location.hash;
}

function getServerHash() {
  return "";
}

export default function Header({
  children,
  title,
  actions,
  drawerId,
  sidebarExpanded,
  onToggleSidebar,
  className = "",
  ...props
}: HeaderProps) {
  const { scrollY } = useScroll();
  const reduceMotion = useReducedMotion();
  const [hidden, setHidden] = useState(false);
  const headerRef = useRef<HTMLDivElement>(null);
  const [visibleSection, setVisibleSection] = useState<string | null>(null);

  // Navigation keeps the header hidden until manual scrolling resumes.
  const navigationScroll = useRef(false);

  const pathname = usePathname();

  const hash = useSyncExternalStore(
    subscribeToNavigation,
    getHash,
    getServerHash,
  );

  const pageTitles: Record<string, string> = {
    "/": "Home",
    "/about": "About",
    "/projects": "Projects",
    "/experience": "Experience",
    "/stack": "Stack",
    "/education": "Education",
  };

  const sectionTitles: Record<string, string> = {
    "#home": "Home",
    "#introduction": "Introduction",
    "#about": "About",
    "#projects": "Projects",
    "#experience": "Experience",
    "#stack": "Stack",
    "#education": "Education",
    "#contact": "Contact",
  };

  useEffect(() => {
    if (pathname !== "/") return;

    const main = headerRef.current
      ?.closest(".portfolio-content")
      ?.querySelector("main");

    if (!main) return;

    const sections = Array.from(
      main.querySelectorAll<HTMLElement>(":scope > section[id]"),
    );

    let frame: number | null = null;

    function updateSection() {
      frame = null;

      // Use a point near the upper part of the viewport.
      const detectionLine = window.innerHeight * 0.3;
      let activeSection = sections[0]?.id;

      for (const section of sections) {
        if (section.getBoundingClientRect().top <= detectionLine) {
          activeSection = section.id;
        }
      }

      // Ensure the final section is detected at the bottom.
      const atBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 2;

      if (atBottom) {
        activeSection = sections[sections.length - 1]?.id;
      }

      if (activeSection) {
        setVisibleSection(`#${activeSection}`);
      }
    }

    function scheduleUpdate() {
      if (frame === null) {
        frame = window.requestAnimationFrame(updateSection);
      }
    }

    scheduleUpdate();

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    const resizeObserver = new ResizeObserver(scheduleUpdate);
    resizeObserver.observe(main);

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      resizeObserver.disconnect();

      if (frame !== null) {
        window.cancelAnimationFrame(frame);
      }
    };
  }, [pathname]);

  const currentPageTitle =
    pathname === "/"
      ? (sectionTitles[visibleSection ?? hash] ?? "Home")
      : (pageTitles[pathname] ?? title);

  useEffect(() => {
    const startNavigation = () => {
      navigationScroll.current = true;
      setHidden(true);
    };

    const navigateHome = () => {
      navigationScroll.current = true;
      setHidden(false);
    };

    const resumeManualScroll = () => {
      navigationScroll.current = false;
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        event.target instanceof HTMLElement &&
        event.target.closest("input, textarea, select, [contenteditable]")
      ) {
        return;
      }

      if (
        [
          "ArrowUp",
          "ArrowDown",
          "PageUp",
          "PageDown",
          "Home",
          "End",
          " ",
        ].includes(event.key)
      ) {
        resumeManualScroll();
      }
    };

    window.addEventListener("portfolio:navigate", startNavigation);
    window.addEventListener("portfolio:home", navigateHome);
    window.addEventListener("wheel", resumeManualScroll, {
      passive: true,
    });
    window.addEventListener("touchmove", resumeManualScroll, {
      passive: true,
    });
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("portfolio:navigate", startNavigation);
      window.removeEventListener("portfolio:home", navigateHome);
      window.removeEventListener("wheel", resumeManualScroll);
      window.removeEventListener("touchmove", resumeManualScroll);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useMotionValueEvent(scrollY, "change", (current) => {
    if (navigationScroll.current) return;

    const previous = scrollY.getPrevious() ?? current;

    if (current === previous) return;

    setHidden(current > previous && current > 150);
  });

  return (
    <motion.div
      ref={headerRef}
      className="portfolio-scroll-header"
      initial={false}
      animate={{
        y: hidden ? "-100%" : "0%",
      }}
      transition={{
        duration: reduceMotion ? 0 : 0.25,
        ease: "easeInOut",
      }}
      style={{
        pointerEvents: hidden ? "none" : "auto",
      }}
      onFocusCapture={() => setHidden(false)}
    >
      <div className="portfolio-header-surface">
        <header
          {...props}
          className={`
            flex
            min-h-16 w-full min-w-0
            px-4 py-3
            text-foreground
            bg-background
            border-b border-border
            shrink-0 items-center gap-3
            sm:px-6
            lg:px-8
            ${className}
          `}
        >
          {drawerId && (
            <Tooltip
              content={sidebarExpanded ? "Collapse sidebar" : "Expand sidebar"}
              position="bottom"
              collapsedOnly={false}
              className="!w-auto shrink-0 hover:z-50 focus-within:z-50"
            >
              <button
                type="button"
                onClick={onToggleSidebar}
                aria-label={
                  sidebarExpanded ? "Collapse sidebar" : "Expand sidebar"
                }
                aria-controls={`${drawerId}-panel`}
                aria-expanded={sidebarExpanded}
                className="
                flex
                size-10 shrink-0 items-center justify-center
                p-0
                text-sidebar-foreground
                bg-transparent
                rounded-[var(--radius)] border-0
                transition-colors
                duration-[var(--duration-normal)]
                ease-[var(--ease-standard)]
                hover:bg-sidebar-accent
                hover:text-sidebar-accent-foreground
                focus-visible:outline-2
                focus-visible:outline-sidebar-ring
              "
              >
                <SidebarSimpleIcon
                  size={20}
                  aria-hidden="true"
                  className="size-5 shrink-0"
                />
              </button>
            </Tooltip>
          )}

          <div className="flex min-w-0 flex-1 items-center gap-3">
            {currentPageTitle && (
              <>
                <LineVerticalIcon
                  size={24}
                  weight="light"
                  aria-hidden="true"
                  className="shrink-0 text-border"
                />

                <span className="truncate font-display text-sm text-foreground">
                  {currentPageTitle}
                </span>
              </>
            )}

            {children}
          </div>

          {actions && (
            <div className="flex shrink-0 items-center gap-2">{actions}</div>
          )}
        </header>
      </div>
    </motion.div>
  );
}
