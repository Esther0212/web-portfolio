"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import {
  ArrowSquareOutIcon,
  DownloadSimpleIcon,
  ImageIcon,
  XIcon,
  CaretLeftIcon,
  CaretRightIcon,
} from "@phosphor-icons/react";

import Tooltip from "./tooltip";
import DotPagination from "./dot-pagination";
import { getButtonStyles } from "./button";

export type PreviewImage = {
  src: string;
  alt: string;
};

type ProjectImagePreviewProps = {
  src: string;
  alt: string;
  images?: readonly PreviewImage[];
};

export default function ProjectImagePreview({
  src,
  alt,
  images,
}: ProjectImagePreviewProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const [arrowsVisible, setArrowsVisible] = useState(true);
  const arrowsTimer = useRef<number | null>(null);

  function revealArrows() {
    if (arrowsTimer.current !== null) {
      window.clearTimeout(arrowsTimer.current);
    }

    setArrowsVisible(true);

    arrowsTimer.current = window.setTimeout(() => {
      setArrowsVisible(false);
      arrowsTimer.current = null;
    }, 3000);
  }

  useEffect(() => {
    return () => {
      if (arrowsTimer.current !== null) {
        window.clearTimeout(arrowsTimer.current);
      }
    };
  }, []);
  const headingId = useId();
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const gallery = images?.length ? images : [{ src, alt }];
  const activeImage = gallery[activeIndex] ?? gallery[0];

  const [direction, setDirection] = useState(1);

  function previousImage() {
    revealArrows();
    setDirection(-1);

    setActiveIndex(
      (current) => (current - 1 + gallery.length) % gallery.length,
    );
  }

  function nextImage() {
    revealArrows();
    setDirection(1);

    setActiveIndex((current) => (current + 1) % gallery.length);
  }

  useEffect(() => {
    if (!open) return;

    const root = document.documentElement;
    const previousOverflow = root.style.overflow;

    root.style.overflow = "hidden";

    return () => {
      root.style.overflow = previousOverflow;
    };
  }, [open]);

  const toolbarClass = `
    inline-flex size-10 shrink-0 items-center justify-center
    rounded-md text-muted-foreground
    transition-colors hover:bg-muted hover:text-foreground
    focus-visible:outline-2
    focus-visible:outline-offset-2
    focus-visible:outline-ring
  `;

  return (
    <>
      <button
        type="button"
        className="project-image-trigger"
        aria-label={`Preview ${alt}`}
        aria-haspopup="dialog"
        onClick={() => {
          const clickedIndex = gallery.findIndex((image) => image.src === src);

          setActiveIndex(clickedIndex >= 0 ? clickedIndex : 0);
          revealArrows();
          dialogRef.current?.showModal();
          setOpen(true);
        }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          unoptimized
          sizes="(max-width: 767px) 50vw, 600px"
          className="publication-poster-image"
        />
      </button>

      <dialog
        ref={dialogRef}
        data-reveal-skip
        aria-labelledby={headingId}
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.target !== event.currentTarget) return;

          const bounds = event.currentTarget.getBoundingClientRect();

          if (
            event.clientX < bounds.left ||
            event.clientX > bounds.right ||
            event.clientY < bounds.top ||
            event.clientY > bounds.bottom
          ) {
            event.currentTarget.close();
          }
        }}
        className="
          fixed inset-0 m-auto
          h-[90dvh] max-h-[calc(100dvh-2rem)]
          w-[calc(100%-2rem)] max-w-6xl
          overflow-hidden rounded-lg
          bg-background text-foreground
          shadow-2xl backdrop:bg-black/75
        "
      >
        <div className="flex h-full min-h-0 flex-col">
          <div
            className="
              relative z-10 flex shrink-0
              items-center justify-between gap-3
              border-b border-border
              bg-card px-3 py-3 text-card-foreground
              sm:px-5
            "
          >
            <div className="flex min-w-0 items-center gap-2">
              <ImageIcon
                size={24}
                className="shrink-0 text-primary"
                aria-hidden="true"
              />

              <h2
                id={headingId}
                className="
                  m-0 truncate text-base
                  font-normal text-card-foreground
                "
              >
                Image Preview
              </h2>
            </div>

            <div className="flex shrink-0 items-center gap-1">
              <Tooltip
                content="Download image"
                position="bottom"
                collapsedOnly={false}
                className="!w-auto shrink-0"
              >
                <a
                  href={activeImage.src}
                  download
                  aria-label="Download image"
                  className={toolbarClass}
                >
                  <DownloadSimpleIcon size={21} aria-hidden="true" />
                </a>
              </Tooltip>

              <Tooltip
                content="Open in new tab"
                position="bottom"
                collapsedOnly={false}
                className="!w-auto shrink-0"
              >
                <a
                  href={activeImage.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open image in a new tab"
                  className={toolbarClass}
                >
                  <ArrowSquareOutIcon size={21} aria-hidden="true" />
                </a>
              </Tooltip>

              <Tooltip
                content="Close"
                position="bottom"
                collapsedOnly={false}
                className="!w-auto shrink-0"
              >
                <button
                  type="button"
                  autoFocus
                  aria-label="Close image preview"
                  onClick={() => dialogRef.current?.close()}
                  className={toolbarClass}
                >
                  <XIcon size={20} aria-hidden="true" />
                </button>
              </Tooltip>
            </div>
          </div>

          <div
            className="project-image-area relative min-h-0 w-full flex-1 bg-background"
            data-arrows-visible={arrowsVisible}
            style={{ touchAction: "pan-y pinch-zoom" }}
            onPointerMove={revealArrows}
            onPointerDown={revealArrows}
            onTouchStart={(event) => {
              swipeStart.current = null;

              if (event.touches.length !== 1 || gallery.length < 2) return;

              // Keep the arrow buttons working as ordinary buttons.
              if (
                event.target instanceof Element &&
                event.target.closest("button, a")
              ) {
                return;
              }

              const touch = event.touches[0];

              swipeStart.current = {
                x: touch.clientX,
                y: touch.clientY,
              };
            }}
            onTouchMove={(event) => {
              // Let multi-touch gestures work without switching images.
              if (event.touches.length !== 1) {
                swipeStart.current = null;
              }
            }}
            onTouchEnd={(event) => {
              const start = swipeStart.current;
              swipeStart.current = null;

              if (!start || event.touches.length > 0) return;

              const touch = event.changedTouches[0];
              if (!touch) return;

              const dx = touch.clientX - start.x;
              const dy = touch.clientY - start.y;

              if (Math.abs(dx) < 40 || Math.abs(dx) <= Math.abs(dy) * 1.2) {
                return;
              }

              if (dx < 0) {
                nextImage();
              } else {
                previousImage();
              }
            }}
            onTouchCancel={() => {
              swipeStart.current = null;
            }}
          >
            {open && (
              <Image
                src={activeImage.src}
                alt={activeImage.alt}
                fill
                unoptimized
                sizes="(max-width: 1152px) 100vw, 1152px"
                className="object-contain"
              />
            )}

            {gallery.length > 1 && (
              <>
                <Tooltip
                  content="Previous image"
                  position="right"
                  collapsedOnly={false}
                  className="
                    project-image-arrow
                    !absolute left-2 top-1/2 z-20
                    !w-auto -translate-y-1/2
                    sm:left-4
                    "
                >
                  <button
                    type="button"
                    aria-label="Previous image"
                    onClick={previousImage}
                    className={`
                        ${getButtonStyles("secondary")}
                        inline-flex size-10 shrink-0
                        items-center justify-center p-0!
                    `}
                  >
                    <CaretLeftIcon size={24} aria-hidden="true" />
                  </button>
                </Tooltip>

                <Tooltip
                  content="Next image"
                  position="left"
                  collapsedOnly={false}
                  className="
                    project-image-arrow
                    !absolute right-2 top-1/2 z-20
                    !w-auto -translate-y-1/2
                    sm:right-4
                    "
                >
                  <button
                    type="button"
                    aria-label="Next image"
                    onClick={nextImage}
                    className={`
                        ${getButtonStyles("secondary")}
                        inline-flex size-10 shrink-0
                        items-center justify-center p-0!
                    `}
                  >
                    <CaretRightIcon size={24} aria-hidden="true" />
                  </button>
                </Tooltip>
              </>
            )}
          </div>

          {gallery.length > 1 && (
            <div
              className="
                relative z-10 flex shrink-0
                items-center justify-center
                border-t border-border
                bg-card px-3 py-3 text-card-foreground
                sm:px-5
              "
            >
              <DotPagination
                count={gallery.length}
                current={activeIndex}
                direction={direction}
                label="Image preview"
                onChange={(index) => {
                  setDirection(index < activeIndex ? -1 : 1);
                  setActiveIndex(index);
                }}
              />

              <span
                className="sr-only"
                role="status"
                aria-live="polite"
                aria-atomic="true"
              >
                Image {activeIndex + 1} of {gallery.length}
              </span>
            </div>
          )}
        </div>
      </dialog>
    </>
  );
}
