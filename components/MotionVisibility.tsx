"use client";

import { useEffect } from "react";

export function MotionVisibility() {
  useEffect(()=>{
    const elements = [...document.querySelectorAll<HTMLElement>("[data-loop]")];
    const observer = new IntersectionObserver(entries=>{
      for (const entry of entries) entry.target.toggleAttribute("data-in-view",entry.isIntersecting);
    });
    elements.forEach(el=>observer.observe(el));
    return ()=>observer.disconnect();
  },[]);
  return null;
}
