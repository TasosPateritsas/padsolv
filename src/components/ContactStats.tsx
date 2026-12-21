"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type TransitionEvent } from "react";
import { site } from "@/config/site";
import { useLocale } from "@/i18n/LocaleProvider";
import { fill } from "@/lib/fill";
import { revealDelay, useReducedMotion, useReveal } from "@/lib/reveal";

const AUTO_MS = 3500;
const EXIT_MS = 300;
const COUNT_MS = 1600;
const COUNT_START_MS = 300;

const slides = site.stats.filter((stat) => stat.id !== "engineers");
const [leftPhoto, rightPhoto] = site.images.contactBand;

function easeOutQuart(progress: number) {
  return 1 - (1 - progress) ** 4;
}

export function ContactStats() {
  const { t } = useLocale();
  const copy = t.contactPage.band;
  const [bandRef, bandRevealed, bandAnimated] = useReveal<HTMLDivElement>(0.2);
  const reduced = useReducedMotion();
  const [started, setStarted] = useState(false);
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<"idle" | "exit" | "enter">("idle");
  const [count, setCount] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [inView, setInView] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [timerKey, setTimerKey] = useState(0);
  const exitTimer = useRef<number | null>(null);
  const slide = slides[index];

  useEffect(() => {
    const node = bandRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = Boolean(entry?.isIntersecting);
        setInView(visible);
        // Already on screen when the page started, so there is no entrance to wait for.
        if (visible && node.classList.contains("is-revealed")) setStarted(true);
      },
      { threshold: 0.15 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [bandRef]);

  useEffect(() => {
    const update = () => setPageVisible(!document.hidden);
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);

  const goTo = useCallback(
    (next: number) => {
      if (next === index) return;
      if (exitTimer.current != null) window.clearTimeout(exitTimer.current);
      if (reduced) {
        setIndex(next);
        return;
      }
      setPhase("exit");
      exitTimer.current = window.setTimeout(() => {
        exitTimer.current = null;
        setCount(0);
        setIndex(next);
        setPhase("enter");
        window.requestAnimationFrame(() => window.requestAnimationFrame(() => setPhase("idle")));
      }, EXIT_MS);
    },
    [index, reduced],
  );

  useEffect(() => {
    if (!started || reduced) return;
    const target = slides[index].value;
    const begin = performance.now();
    let frame = 0;
    const step = (now: number) => {
      const progress = Math.min(1, (now - begin) / COUNT_MS);
      setCount(Math.round(easeOutQuart(progress) * target));
      if (progress < 1) frame = window.requestAnimationFrame(step);
    };
    frame = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(frame);
  }, [started, index, reduced]);

  useEffect(() => {
    if (!started || hovered || focused || !inView || !pageVisible || reduced) return;
    const timer = window.setTimeout(() => goTo((index + 1) % slides.length), AUTO_MS);
    return () => window.clearTimeout(timer);
  }, [started, hovered, focused, inView, pageVisible, reduced, index, timerKey, goTo]);

  useEffect(
    () => () => {
      if (exitTimer.current != null) window.clearTimeout(exitTimer.current);
    },
    [],
  );

  function onCardShown(event: TransitionEvent<HTMLDivElement>) {
    if (started || !bandAnimated || event.target !== event.currentTarget || event.propertyName !== "opacity") return;
    window.setTimeout(() => setStarted(true), COUNT_START_MS);
  }

  function selectSlide(next: number) {
    goTo(next);
    setTimerKey((key) => key + 1);
  }

  return (
    <section className="contact-band" aria-label={copy.slidesLabel}>
      <div ref={bandRef} className={`band-grid${bandRevealed ? " is-revealed" : ""}`}>
        <div className="band-photo is-left gx-up">
          <Image src={leftPhoto} alt="" fill sizes="(min-width: 1024px) 30vw, (min-width: 768px) 50vw, 100vw" />
        </div>

        <div className="band-card-cell gx-up" style={revealDelay(0.3, 0.18)} onTransitionEnd={onCardShown}>
          <div
            className="stat-card"
            data-cursor="dark"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onFocusCapture={() => setFocused(true)}
            onBlurCapture={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false);
            }}
          >
            <div className="stat-slide" data-phase={phase}>
              <p className="stat-value">
                {reduced || (!started && !bandAnimated) ? slide.value : count}
                <sup>{slide.suffix}</sup>
              </p>
              <p className="stat-label">{t.stats[slide.id].label}</p>
              <p className="stat-note">{t.stats[slide.id].note}</p>
            </div>

            <div className="stat-dots">
              <div className="stat-dots-track">
                <span className="stat-dot-ring" style={{ transform: `translateX(${index * 30}px)` }} aria-hidden />
                {slides.map((item, dotIndex) => (
                  <button
                    key={item.id}
                    type="button"
                    className="stat-dot-button"
                    aria-label={fill(copy.slideLabel, { index: dotIndex + 1 })}
                    aria-current={dotIndex === index ? "true" : undefined}
                    onClick={() => {
                      selectSlide(dotIndex);
                    }}
                  >
                    <span className={`stat-dot${dotIndex === index ? " is-active" : ""}`} />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="band-photo is-right gx-up" style={revealDelay(0.6, 0.36)}>
          <Image src={rightPhoto} alt="" fill sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw" />
        </div>
      </div>
    </section>
  );
}
