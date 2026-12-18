"use client";

import { useEffect, useRef } from "react";

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    const dot = cursor.querySelector<HTMLElement>(".custom-cursor__dot");
    const ring = cursor.querySelector<HTMLElement>(".custom-cursor__ring");
    if (!dot || !ring) return;

    const root = document.documentElement;
    const media = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );

    const target = { x: 0, y: 0 };
    const position = { x: 0, y: 0 };

    let visible = false;
    let frame = 0;
    let previousTime = 0;

    function place(element: HTMLElement, x: number, y: number) {
      element.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
    }

    function hide() {
      visible = false;
      cursor!.style.opacity = "0";
      root.classList.remove("custom-cursor-active");
      cancelAnimationFrame(frame);
      frame = 0;
      previousTime = 0;
    }

    function animate(time: number) {
      frame = 0;
      if (!visible) return;

      const delta = previousTime
        ? Math.min((time - previousTime) / 16.667, 3)
        : 1;

      previousTime = time;

      const amount = 1 - Math.pow(1 - 0.18, delta);

      position.x += (target.x - position.x) * amount;
      position.y += (target.y - position.y) * amount;

      const distance =
        Math.abs(target.x - position.x) + Math.abs(target.y - position.y);

      if (distance < 0.1) {
        position.x = target.x;
        position.y = target.y;
      }

      place(ring!, position.x, position.y);

      if (distance >= 0.1) {
        frame = requestAnimationFrame(animate);
      } else {
        previousTime = 0;
      }
    }

    function handleMove(event: PointerEvent) {
      if (!media.matches || event.pointerType !== "mouse") {
        hide();
        return;
      }

      target.x = event.clientX;
      target.y = event.clientY;

      if (!visible) {
        position.x = target.x;
        position.y = target.y;
        place(ring!, position.x, position.y);

        visible = true;
        cursor!.style.opacity = "1";
        root.classList.add("custom-cursor-active");
      }

      dot!.style.transform = `translate(${target.x - 3.5}px, ${target.y - 3.5}px)`;

      if (!frame) {
        frame = requestAnimationFrame(animate);
      }
    }

    function handleVisibility() {
      if (document.hidden) hide();
    }

    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("blur", hide);
    root.addEventListener("pointerleave", hide);
    document.addEventListener("visibilitychange", handleVisibility);
    media.addEventListener("change", hide);

    return () => {
      hide();
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("blur", hide);
      root.removeEventListener("pointerleave", hide);
      document.removeEventListener("visibilitychange", handleVisibility);
      media.removeEventListener("change", hide);
    };
  }, []);

  return (
    <div ref={cursorRef} className="custom-cursor" aria-hidden="true">
      <span className="custom-cursor__ring">
        <svg className="custom-cursor__ring-outline" viewBox="0 0 38 38">
          <circle
            cx="19"
            cy="19"
            r="18"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.6"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </span>
      <span className="custom-cursor__dot size-[7px] shrink-0 rounded-full bg-primary" />
    </div>
  );
}
