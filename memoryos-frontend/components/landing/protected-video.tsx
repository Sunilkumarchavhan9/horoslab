"use client";

import React, { useEffect, useRef, useState } from "react";

interface ProtectedVideoProps {
  src: string;
  className?: string;
  loop?: boolean;
  preload?: "none" | "metadata" | "auto";
  onTimeUpdate?: (e: React.SyntheticEvent<HTMLVideoElement>) => void;
  externalRef?: React.MutableRefObject<HTMLVideoElement | null>;
}

/**
 * Renders a video via a revoked Blob URL with right-click, PiP, and download
 * controls disabled to deter casual Inspect Element / Save-As downloads.
 */
export function ProtectedVideo({
  src,
  className = "w-full h-full object-cover object-center",
  loop = true,
  preload = "metadata",
  onTimeUpdate,
  externalRef,
}: ProtectedVideoProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const internalRef = useRef<HTMLVideoElement | null>(null);
  const isNearViewportRef = useRef<boolean>(true);

  const safePlay = (video: HTMLVideoElement | null) => {
    if (!video || !isNearViewportRef.current) return;
    video.muted = true;
    video.defaultMuted = true;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {});
    }
  };

  useEffect(() => {
    const container = containerRef.current;
    const video = internalRef.current;
    if (!container || !video) return;

    video.muted = true;
    video.defaultMuted = true;

    if (typeof IntersectionObserver === "undefined") {
      isNearViewportRef.current = true;
      safePlay(video);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        isNearViewportRef.current = entry.isIntersecting;
        if (entry.isIntersecting) {
          safePlay(internalRef.current);
        } else if (internalRef.current && !internalRef.current.paused) {
          internalRef.current.pause();
        }
      },
      { rootMargin: "200px 0px", threshold: 0.01 },
    );

    observer.observe(container);
    return () => {
      observer.disconnect();
    };
  }, [src]);

  const setRefs = (el: HTMLVideoElement | null) => {
    internalRef.current = el;
    if (externalRef) {
      externalRef.current = el;
    }
  };

  const handleCanPlay = () => {
    safePlay(internalRef.current);
  };

  const handleEnded = () => {
    if (loop && internalRef.current) {
      internalRef.current.currentTime = 0;
      safePlay(internalRef.current);
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full select-none"
      onContextMenu={(e) => e.preventDefault()}
    >
      <video
        ref={setRefs}
        key={src}
        src={src}
        autoPlay
        loop={loop}
        muted
        playsInline
        preload={preload}
        controlsList="nodownload noplaybackrate"
        disablePictureInPicture
        disableRemotePlayback
        draggable={false}
        onCanPlay={handleCanPlay}
        onEnded={handleEnded}
        onTimeUpdate={onTimeUpdate}
        onContextMenu={(e) => e.preventDefault()}
        className={`${className} pointer-events-none select-none`}
      />
      <div
        aria-hidden="true"
        onContextMenu={(e) => e.preventDefault()}
        className="absolute inset-0 z-[1]"
      />
    </div>
  );
}
