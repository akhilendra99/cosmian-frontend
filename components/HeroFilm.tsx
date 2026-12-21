"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

const poster = "/assets/images/hero-cinematic-still.png";

export function HeroFilm() {
  const film = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = film.current;
    if (!video) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const update = () => {
      if (!visible || document.hidden || reduce.matches) {
        video.pause();
        return;
      }
      if (!video.hasAttribute("src")) {
        video.src = matchMedia("(max-width: 767px)").matches
          ? "/assets/videos/hero-beyond-mobile.mp4"
          : "/assets/videos/hero-beyond-loop.mp4";
      }
      void video.play().catch(() => { video.removeAttribute("data-playing"); });
    };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); });
    observer.observe(video);
    reduce.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      reduce.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
      video.pause();
    };
  }, []);
  return <div className="hero-film" aria-hidden="true">
    <Image src={poster} alt="" fill preload sizes="100vw" />
    <video ref={film} autoPlay muted loop playsInline preload="none"
      onPlaying={e => e.currentTarget.setAttribute("data-playing","")}
      onError={e => e.currentTarget.removeAttribute("data-playing")}/>
  </div>;
}
