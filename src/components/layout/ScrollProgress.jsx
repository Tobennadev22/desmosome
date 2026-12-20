"use client";

import { useEffect } from "react";

/** Thin bar at the top of the window showing how far the page is scrolled. */
export default function ScrollProgress() {
  useEffect(() => {
    const root = document.documentElement;
    let frame = 0;

    function update() {
      frame = 0;
      const scrollable = root.scrollHeight - root.clientHeight;
      const progress = scrollable > 0 ? (root.scrollTop / scrollable).toFixed(4) : "0";
      root.style.setProperty("--scroll-progress", progress);
    }

    function scheduleUpdate() {
      frame ||= requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  return <div className="scroll-progress" aria-hidden="true" />;
}
