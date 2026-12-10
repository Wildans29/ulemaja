"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { CatalogItem } from "../../invitations/registry";
import { DualPhoneMockup } from "./DualPhoneMockup";
import styles from "./hero-carousel.module.css";

const DURATION = 3000;

interface HeroCarouselProps {
  designs: CatalogItem[];
}

export function HeroCarousel({ designs }: HeroCarouselProps) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [cycle, setCycle] = useState(0);

  const touchStart = useRef<number | null>(null);

  const total = designs.length;
  const current = designs[active % Math.max(total, 1)];

  const running = playing && !hovered && !focused && !hidden && total > 1;

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");

    function syncVisibility() {
      setHidden(document.hidden);
    }

    function syncMotion() {
      if (media.matches) setPlaying(false);
    }

    syncVisibility();
    syncMotion();

    document.addEventListener("visibilitychange", syncVisibility);

    media.addEventListener("change", syncMotion);

    return () => {
      document.removeEventListener("visibilitychange", syncVisibility);

      media.removeEventListener("change", syncMotion);
    };
  }, []);

  useEffect(() => {
    if (!running) return;

    const timer = window.setTimeout(() => {
      setActive((previous) => (previous + 1) % total);
    }, DURATION);

    return () => window.clearTimeout(timer);
  }, [active, running, total, cycle]);

  function goTo(index: number) {
    if (!total) return;

    setActive((index + total) % total);
    setCycle((previous) => previous + 1);
  }

  function next() {
    goTo(active + 1);
  }

  function previous() {
    goTo(active - 1);
  }

  if (!current) return null;

  return (
    <div
      className={styles.carousel}
      role="region"
      aria-roledescription="carousel"
      aria-label="Koleksi desain ULEMAJA"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setFocused(false);
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") {
          event.preventDefault();
          next();
        }

        if (event.key === "ArrowLeft") {
          event.preventDefault();
          previous();
        }
      }}
    >
      {/* MOCKUP SLIDES */}

      <div
        className={styles.viewport}
        onTouchStart={(event) => {
          touchStart.current = event.touches[0].clientX;
        }}
        onTouchEnd={(event) => {
          if (touchStart.current === null) return;

          const distance = touchStart.current - event.changedTouches[0].clientX;

          if (distance > 45) next();
          if (distance < -45) previous();

          touchStart.current = null;
        }}
        onTouchCancel={() => {
          touchStart.current = null;
        }}
      >
        {designs.map((design, index) => (
          <div key={design.slug} className={`${styles.slide} ${index === active ? styles.active : ""}`} aria-hidden={index !== active}>
            <DualPhoneMockup design={design} featured={index === 0} />
          </div>
        ))}
      </div>

      {/* TEMPLATE CAPTION */}

      <div className={styles.caption} aria-live={running ? "off" : "polite"}>
        <span>STUDIO PREVIEW</span>

        <span>
          {String(current.edition).padStart(2, "0")}
          {" / "}
          {current.name.toUpperCase()}
        </span>
      </div>

      {/* PROGRESS BAR */}

      <div className={styles.progressTrack}>{running && <div key={`${active}-${cycle}`} className={styles.progress} />}</div>

      {/* NAVIGATION */}

      <div className={styles.controls}>
        <button type="button" className={styles.arrow} onClick={previous} aria-label="Tema sebelumnya" disabled={total < 2}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
        </button>

        <div className={styles.dots}>
          {designs.map((design, index) => (
            <button
              type="button"
              key={design.slug}
              className={`${styles.dot} ${index === active ? styles.dotActive : ""}`}
              onClick={() => goTo(index)}
              aria-label={`Tampilkan ${design.name}`}
              aria-current={index === active ? "true" : undefined}
            />
          ))}
        </div>

        <button type="button" className={styles.arrow} onClick={next} aria-label="Tema berikutnya" disabled={total < 2}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* BOTTOM ACTIONS */}

      <div className={styles.bottom}>
        <button type="button" className={styles.playButton} onClick={() => setPlaying((value) => !value)} aria-label={playing ? "Hentikan autoplay" : "Mulai autoplay"}>
          {playing ? (
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9 5v14M15 5v14" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m8 5 12 7-12 7z" />
            </svg>
          )}

          {playing ? "Pause" : "Play"}
        </button>

        <span className={styles.counter}>
          {String(active + 1).padStart(2, "0")}
          {" / "}
          {String(total).padStart(2, "0")}
        </span>

        <Link href={current.demoRoute} className={styles.previewLink}>
          Live Preview ↗
        </Link>
      </div>
    </div>
  );
}
