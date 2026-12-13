import { useEffect, useRef } from "react";
import s from "./moonlit.module.css";

// Feathered planes share a single decoded painting per aspect ratio.
export function MoonlitCanvas() {
  const canvas = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = canvas.current;
    if (!node) return;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    function move(event: PointerEvent) {
      if (media.matches || event.pointerType !== "mouse" || frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        node?.style.setProperty("--drift", `${event.clientX / innerWidth - 0.5}`);
      });
    }
    const pause = () => node.toggleAttribute("data-paused", document.hidden);
    document.addEventListener("visibilitychange", pause);
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      document.removeEventListener("visibilitychange", pause);
    };
  }, []);

  return (
    <div ref={canvas} className={s.canvas} aria-hidden="true">
      <div className={s.paint}>
        <i className={s.sky} />
        <i className={s.beam} />
        <i className={s.peaks} />
        <i className={s.cloud} />
        <i className={s.pines} />
        <i className={s.fog} />
        <i className={s.shimmer} />
        <i className={s.west} />
        <i className={s.east} />
        <svg viewBox="0 0 100 45" className={s.flock} fill="currentColor">
          <path d="M0 21Q14 19 18 26Q22 16 36 17Q24 19 18 32Q12 22 0 21M43 6Q53 5 56 10Q60 2 70 1Q60 5 56 15Q52 8 43 6M66 33Q74 31 79 36Q81 29 93 27Q83 31 79 40Q74 34 66 33" />
        </svg>
        {Array.from({ length: 16 }, (_, i) => (
          <b
            key={i}
            style={{
              left: `${(i * 37 + 2) % 99}%`,
              bottom: `${(i * 17 + 2) % 36}%`,
              animationDelay: `-${i * 1.3}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
