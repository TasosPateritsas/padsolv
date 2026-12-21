"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

export function useReducedMotion() {
  return useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => false,
  );
}

/**
 * Reveals a `.gx-up` group once, when `threshold` of the observed element is visible.
 *
 * The server HTML is already revealed, so text never waits for JavaScript. Once the page is running,
 * only groups still below the screen are hidden, out of sight, and they animate in on scroll.
 *
 * Returns `[ref, revealed, animated]`. `animated` turns true when a hidden group comes in: use it to
 * start counters, because `revealed` is true from the start.
 */
export function useReveal<T extends Element>(threshold = 0.15, rootMargin?: string) {
  const ref = useRef<T>(null);
  const [phase, setPhase] = useState<"static" | "hidden" | "animated">("static");

  useEffect(() => {
    const node = ref.current;
    if (!node || window.matchMedia(REDUCED_MOTION).matches) return;

    let hidden = false;
    const desktop = window.matchMedia("(min-width: 1024px)").matches;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        if (!hidden) {
          // First report: leave alone anything the visitor can already see or has scrolled past.
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            observer.disconnect();
            return;
          }
          hidden = true;
          setPhase("hidden");
          return;
        }
        if (!entry.isIntersecting) return;
        setPhase("animated");
        observer.disconnect();
      },
      {
        threshold,
        rootMargin: rootMargin ?? (desktop ? "0px 0px -10% 0px" : "0px 0px -5% 0px"),
      },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  return [ref, phase !== "hidden", phase === "animated"] as const;
}

/** Entrance delay in seconds; `mobile` applies below 1024px. */
export function revealDelay(desktop: number, mobile = desktop): CSSProperties {
  return { "--gx-delay": `${desktop}s`, "--gx-delay-sm": `${mobile}s` } as CSSProperties;
}

/** The standard sibling stagger: 0.1s on desktop, 0.06s (max 0.3s) below 1024px. */
export function stagger(index: number): CSSProperties {
  return revealDelay(index * 0.1, Math.min(index * 0.06, 0.3));
}
