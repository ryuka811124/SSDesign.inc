"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

/** The hexagon tunnel from ssdgn.info, fixed behind the landing page's dark sections. */
export function VideoBackdrop() {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = video.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.play().catch(() => {});
  }, []);

  const toggle = () => {
    const el = video.current;
    if (!el) return;
    const start = el.paused;
    document.documentElement.dataset.motion = start ? "on" : "off";
    if (start) el.play().catch(() => {});
    else el.pause();
  };

  return (
    <>
      <video
        ref={video}
        aria-hidden
        muted
        loop
        playsInline
        preload="metadata"
        poster="/video/hex-tunnel.jpg"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="fixed inset-0 -z-10 h-lvh w-full object-cover mix-blend-screen"
      >
        <source src="/video/hex-tunnel.mp4" type="video/mp4" />
      </video>
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "背景の動きを止める" : "背景の動きを再生する"}
        className="absolute bottom-3 right-3 z-20 grid size-11 place-items-center text-mist hover:text-white lg:right-6"
      >
        {playing ? <Pause aria-hidden className="size-4" /> : <Play aria-hidden className="size-4" />}
      </button>
    </>
  );
}
