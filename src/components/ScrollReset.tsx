"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/** Last scroll position per page, keyed by path + query (Next's history.state carries no per-entry key). */
const positions = new Map<string, number>();

function pageKey() {
  return window.location.pathname + window.location.search;
}

function scrollToHash() {
  const id = decodeURIComponent(window.location.hash.slice(1));
  const target = document.getElementById(id);
  if (!target) return;
  const top = target.getBoundingClientRect().top + window.scrollY - 100;
  window.scrollTo({ top: Math.max(0, top), behavior: "auto" });
}

export function ScrollReset() {
  const pathname = usePathname();
  const renderedPath = useRef(pathname);
  const fromPop = useRef(false);
  const restoreY = useRef(0);
  /** True between a Back/Forward navigation and the restore, so the old page's scroll is not saved under the new key. */
  const frozen = useRef(false);
  const skipFirst = useRef(true);

  useEffect(() => {
    const previous = history.scrollRestoration;
    history.scrollRestoration = "manual";

    const save = () => {
      if (!frozen.current) positions.set(pageKey(), window.scrollY);
    };
    const onPop = () => {
      // Hash-only or query-only changes keep the same page, so there is nothing to restore.
      if (window.location.pathname === renderedPath.current) return;
      restoreY.current = positions.get(pageKey()) ?? 0;
      fromPop.current = true;
      frozen.current = true;
    };

    save();
    window.addEventListener("scroll", save, { passive: true });
    window.addEventListener("popstate", onPop);
    return () => {
      history.scrollRestoration = previous;
      window.removeEventListener("scroll", save);
      window.removeEventListener("popstate", onPop);
    };
  }, []);

  useEffect(() => {
    renderedPath.current = pathname;
    if (skipFirst.current) {
      skipFirst.current = false;
      return;
    }

    let userMoved = false;
    let frame = 0;
    const stopPin = () => {
      userMoved = true;
    };
    // Keep the target position for a moment: late layout (images, sticky sections) can move the page.
    const pinTo = (y: number) => {
      window.scrollTo(0, y);
      const started = performance.now();
      const pin = (now: number) => {
        if (userMoved || now - started > 1200) {
          frozen.current = false;
          return;
        }
        if (Math.abs(window.scrollY - y) > 1) window.scrollTo(0, y);
        frame = window.requestAnimationFrame(pin);
      };
      window.addEventListener("wheel", stopPin, { passive: true });
      window.addEventListener("touchmove", stopPin, { passive: true });
      frame = window.requestAnimationFrame(pin);
    };

    if (fromPop.current) {
      fromPop.current = false;
      if (window.location.hash) {
        frozen.current = false;
        scrollToHash();
        return;
      }
      pinTo(restoreY.current);
    } else {
      if (window.location.hash) {
        scrollToHash();
        return;
      }
      pinTo(0);
    }

    return () => {
      window.cancelAnimationFrame(frame);
      frozen.current = false;
      window.removeEventListener("wheel", stopPin);
      window.removeEventListener("touchmove", stopPin);
    };
  }, [pathname]);

  return null;
}
