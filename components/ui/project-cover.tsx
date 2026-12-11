"use client";

import Link from "next/link";
import Image from "next/image";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { VideoCameraIcon } from "@phosphor-icons/react";

export const ProjectCoverPlaybackContext = createContext(0);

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
  const playbackRequest = useContext(ProjectCoverPlaybackContext);

  const videoRef = useRef<HTMLVideoElement>(null);
  const activeRef = useRef(false);
  const playOnceRef = useRef(false);
  const playbackVersion = useRef(0);
  const [playing, setPlaying] = useState(false);

  const play = useCallback(async (once = false) => {
    const element = videoRef.current;

    if (!element) return;
    if (!once && activeRef.current) return;

    const version = ++playbackVersion.current;

    if (once) {
      element.pause();
      element.currentTime = 0;
    }

    playOnceRef.current = once;
    element.loop = !once;
    activeRef.current = true;

    try {
      await element.play();

      // Ignore an older playback request.
      if (version !== playbackVersion.current) return;

      if (!activeRef.current) {
        element.pause();
        return;
      }
    } catch {
      if (version !== playbackVersion.current) return;

      activeRef.current = false;
      playOnceRef.current = false;
    }
  }, []);

  const stop = useCallback(() => {
    playbackVersion.current += 1;
    activeRef.current = false;
    playOnceRef.current = false;
    setPlaying(false);

    const element = videoRef.current;

    if (element) {
      element.pause();
      element.currentTime = 0;
      element.loop = true;
    }
  }, []);

  useEffect(() => {
    if (playbackRequest > 0) {
      void play(true);
    }
  }, [playbackRequest, play]);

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
        onPointerLeave={() => {
          if (!playOnceRef.current) stop();
        }}
        onFocus={(event) => {
          if (event.currentTarget.matches(":focus-visible")) {
            void play();
          }
        }}
        onBlur={() => {
          if (!playOnceRef.current) stop();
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
            onEnded={stop}
            onPlaying={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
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
      onPointerLeave={() => {
        if (!playOnceRef.current) stop();
      }}
      onFocus={(event) => {
        if (event.currentTarget.matches(":focus-visible")) {
          void play();
        }
      }}
      onBlur={() => {
        if (!playOnceRef.current) stop();
      }}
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
          onEnded={stop}
          onPlaying={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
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
