"use client";

import { useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/** Elements that fade in as they enter the viewport. */
const REVEAL_SELECTOR = [
  ".hero > .wrap > *",
  ".hero-home > .wrap > *",
  ".sec > .wrap > .eb",
  ".sec > .wrap > h2",
  ".sec > .wrap > .intro",
  ".sec > .wrap > .note",
  ".two > *",
  ".band > *",
  ".band2 > *",
  ".principle-grid > *",
  ".serve-grid > *",
  ".tiles > *",
  ".quote-grid > *",
  ".quote-wall > *",
  ".stat-row > *",
  ".node-grid > *",
  ".protocol > *",
  ".team-grid > *",
  ".repo-grid > *",
  ".report-list > li",
  ".article-list > li",
  ".cards > *",
  ".cols > *",
  ".contact-card",
  ".brief > *",
  ".feature > *",
  ".steps > *",
  ".kv > *",
  ".prac > *",
  ".sc > *",
  ".scroll",
  ".close > .wrap > *",
  ".portal",
]
  .map((selector) => `main ${selector}`)
  .join(", ");

const STAGGER_MS = 45;
const MAX_STAGGERED_SIBLINGS = 4;

function getRevealDelay(element) {
  const siblings = Array.from(element.parentElement.children).filter((sibling) =>
    sibling.matches(REVEAL_SELECTOR),
  );
  const position = Math.min(siblings.indexOf(element), MAX_STAGGERED_SIBLINGS);
  return `${position * STAGGER_MS}ms`;
}

function isInViewport(element) {
  const { top, bottom } = element.getBoundingClientRect();
  return top < window.innerHeight && bottom > 0;
}

export default function RevealOnScroll() {
  const pathname = usePathname();
  const isFirstLoad = useRef(true);

  useLayoutEffect(() => {
    // On the first load the server-rendered page is already on screen,
    // so hiding visible elements to fade them in again would cause a flash.
    const skipVisible = isFirstLoad.current;
    isFirstLoad.current = false;

    const elements = Array.from(document.querySelectorAll(REVEAL_SELECTOR)).filter(
      (element) => !(skipVisible && isInViewport(element)),
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.1 },
    );

    elements.forEach((element) => {
      element.classList.add("reveal");
      element.style.setProperty("--reveal-delay", getRevealDelay(element));
      observer.observe(element);
    });

    return () => {
      observer.disconnect();
      elements.forEach((element) => {
        element.classList.remove("reveal", "is-in");
        element.style.removeProperty("--reveal-delay");
      });
    };
  }, [pathname]);

  return null;
}
