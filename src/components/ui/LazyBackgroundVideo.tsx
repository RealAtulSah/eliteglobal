"use client";

import { useEffect, useRef, useState } from "react";

interface LazyBackgroundVideoProps {
  src: string;
  poster: string;
  className?: string;
}

export function LazyBackgroundVideo({
  src,
  poster,
  className = "",
}: LazyBackgroundVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          if (video.paused) {
            video.play().catch(() => {});
          }
        } else {
          if (!video.paused) {
            video.pause();
          }
        }
      },
      { rootMargin: "250px" }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={videoRef}
      loop
      muted
      playsInline
      preload={shouldLoad ? "metadata" : "none"}
      poster={poster}
      className={className}
      aria-hidden="true"
    >
      {shouldLoad && <source src={src} type="video/mp4" />}
      <track kind="captions" />
    </video>
  );
}
