"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { WeddingflowCarouselStep } from "@/data/projectTypes";
import { useLocale } from "@/i18n/LocaleProvider";
import { useReducedMotion } from "@/lib/reveal";

const FADE_MS = 450;

export function StepCarousel({
  steps,
  listLabel,
  beforeList,
  flipped = false,
}: {
  steps: WeddingflowCarouselStep[];
  listLabel: string;
  /** Optional title/lead above the step list (Three sides). */
  beforeList?: ReactNode;
  /** Venues: text column left, image right. */
  flipped?: boolean;
}) {
  const { locale } = useLocale();
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);
  const [progressKey, setProgressKey] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);

  // Autoplay stops while the pointer is over the carousel, while it is off-screen and while the tab is hidden.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting));
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const sync = () => setTabHidden(document.visibilityState === "hidden");
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, []);

  const playing = !hovered && onScreen && !tabHidden;

  // The progress bar is the clock: when its 3.6s run ends, the next step starts. Pausing the bar pauses the carousel.
  const advance = () => {
    setIndex((current) => (current + 1) % steps.length);
    setProgressKey((key) => key + 1);
  };

  const select = (next: number) => {
    setIndex(next);
    setProgressKey((key) => key + 1);
  };

  const active = steps[index] ?? steps[0];
  if (!active) return null;

  return (
    <div
      ref={rootRef}
      className={`wf-carousel${flipped ? " is-flipped" : ""}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="wf-carousel-media">
        <div className="wf-carousel-frame">
          {steps.map((item, stepIndex) => (
            <div
              key={item.image.en}
              className={`wf-carousel-slide${stepIndex === index ? " is-active" : ""}`}
              style={{ transitionDuration: `${FADE_MS}ms` }}
            >
              <Image
                src={item.image[locale]}
                alt={item.alt[locale]}
                fill
                sizes="(min-width: 1024px) 640px, 100vw"
              />
            </div>
          ))}
        </div>
        <p className="wf-carousel-caption">
          <b>
            {index + 1} · {active.label[locale]}.
          </b>{" "}
          {active.caption[locale]}
        </p>
      </div>
      <div className="wf-carousel-copy">
        {beforeList}
        <p className="wf-carousel-kicker">{listLabel}</p>
        <ol className="wf-carousel-steps">
          {steps.map((item, stepIndex) => {
            const selected = stepIndex === index;
            return (
              <li key={item.label.en}>
                <button
                  type="button"
                  className={`wf-carousel-step${selected ? " is-active" : ""}`}
                  aria-current={selected ? "true" : undefined}
                  onClick={() => select(stepIndex)}
                  onMouseEnter={() => select(stepIndex)}
                >
                  <span className="wf-carousel-num" aria-hidden>
                    {stepIndex + 1}
                  </span>
                  <span className="wf-carousel-step-text">
                    {item.label[locale]}
                    {selected && !reduced && steps.length > 1 ? (
                      <span
                        key={progressKey}
                        className="wf-carousel-progress"
                        style={{ animationPlayState: playing ? "running" : "paused" }}
                        onAnimationEnd={advance}
                        aria-hidden
                      />
                    ) : null}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
