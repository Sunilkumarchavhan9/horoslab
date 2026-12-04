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
  const internalRef = useRef<HTMLVideoElement | null>(null);
  const [resolvedSrc, setResolvedSrc] = useState<string | null>(null);
  const activeBlobUrlRef = useRef<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();

    setResolvedSrc(null);

    fetch(src, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.blob();
      })
      .then((blob) => {
        if (cancelled) return;
        const blobUrl = URL.createObjectURL(blob);
        activeBlobUrlRef.current = blobUrl;
        setResolvedSrc(blobUrl);
      })
      .catch(() => {
        if (!cancelled) {
          setResolvedSrc(src);
        }
      });

    return () => {
      cancelled = true;
      controller.abort();
      if (activeBlobUrlRef.current) {
        URL.revokeObjectURL(activeBlobUrlRef.current);
        activeBlobUrlRef.current = null;
      }
    };
  }, [src]);

  const setRefs = (el: HTMLVideoElement | null) => {
    internalRef.current = el;
    if (externalRef) {
      externalRef.current = el;
    }
  };

  const handleLoadedData = () => {
    if (activeBlobUrlRef.current) {
      URL.revokeObjectURL(activeBlobUrlRef.current);
      activeBlobUrlRef.current = null;
    }
  };

  return (
    <div
      className="relative w-full h-full select-none"
      onContextMenu={(e) => e.preventDefault()}
    >
      <video
        ref={setRefs}
        key={src}
        src={resolvedSrc ?? undefined}
        autoPlay
        loop={loop}
        muted
        playsInline
        preload={preload}
        controlsList="nodownload noplaybackrate"
        disablePictureInPicture
        draggable={false}
        onLoadedData={handleLoadedData}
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
