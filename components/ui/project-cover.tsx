"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef, useState } from "react";
import { VideoCameraIcon } from "@phosphor-icons/react";

type ProjectCoverProps = {
  title: string;
  video?: string;
  poster?: string;
  href?: string;
};

export default function ProjectCover({
  title,
  video,
  poster,
  href,
}: ProjectCoverProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const activeRef = useRef(false);
  const [playing, setPlaying] = useState(false);

  async function play() {
    const element = videoRef.current;
    if (!element || activeRef.current) return;

    activeRef.current = true;

    try {
      await element.play();

      if (!activeRef.current) {
        element.pause();
        return;
      }

      setPlaying(true);
    } catch {
      activeRef.current = false;
      setPlaying(false);
    }
  }

  function stop() {
    activeRef.current = false;
    setPlaying(false);

    const element = videoRef.current;

    if (element) {
      element.pause();
      element.currentTime = 0;
    }
  }

    if (href) {
    return (
      <Link
        href={href}
        className="project-cover surface-muted"
        data-playing={playing}
        aria-label={`View ${title}`}
        draggable={false}
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") void play();
        }}
        onPointerLeave={stop}
        onFocus={(event) => {
          if (event.currentTarget.matches(":focus-visible")) {
            void play();
          }
        }}
        onBlur={stop}
      >
        {video && (
          <video
            ref={videoRef}
            src={video}
            poster={poster}
            muted
            loop
            playsInline
            preload="none"
            aria-hidden="true"
            className="project-cover-video"
            onError={stop}
          />
        )}

        {poster ? (
          <Image
            src={poster}
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, 1200px"
            className="project-cover-poster"
          />
        ) : (
          <span className="project-cover-empty">
            <VideoCameraIcon
              size={40}
              weight="duotone"
              className="text-primary"
              aria-hidden="true"
            />
            <span className="text-caption">{title}</span>
          </span>
        )}
      </Link>
    );
  }

  return (
    <button
      type="button"
      className="project-cover surface-muted"
      data-playing={playing}
      aria-label={`${playing ? "Stop" : "Play"} ${title} preview`}
      aria-pressed={playing}
      disabled={!video}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") void play();
      }}
      onPointerLeave={stop}
      onFocus={(event) => {
        if (event.currentTarget.matches(":focus-visible")) {
          void play();
        }
      }}
      onBlur={stop}
      onClick={() => {
        if (activeRef.current) {
          stop();
        } else {
          void play();
        }
      }}
    >
      {video && (
        <video
          ref={videoRef}
          src={video}
          poster={poster}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          className="project-cover-video"
          onError={stop}
        />
      )}

      {poster ? (
        <Image
          src={poster}
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, 1200px"
          className="project-cover-poster"
        />
      ) : (
        <span className="project-cover-empty">
          <VideoCameraIcon
            size={40}
            weight="duotone"
            className="text-primary"
            aria-hidden="true"
          />
          <span className="text-caption">{title}</span>
        </span>
      )}
    </button>
  );
}