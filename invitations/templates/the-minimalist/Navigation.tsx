"use client";
import { useEffect, useState, useRef, type RefObject } from "react";
import { InvitationNavigation } from "../../shared/InvitationNavigation";
import s from "./navigation.module.css";
const paths: Record<string, string> = {
  mempelai: "M12 21 3 12C-2 4 8 0 12 7 16 0 26 4 21 12Z",
  acara: "M3 5H21V21H3ZM3 10H21M7 2V7M17 2V7",
  galeri: "M3 3H21V21H3ZM3 17 9 11 14 16 17 13 21 17M15 7H17",
  rsvp: "M3 3H21V17H10L4 22V17H3Z",
  hadiah: "M3 9H21V21H3ZM2 5H22V9H2ZM12 5V21M12 5C3 5 6 -2 12 5 18 -2 21 5 12 5",
  kisah: "M4 4H11L12 6 13 4H20V20H13L12 22 11 20H4Z",
  panduan: "M12 11V19M12 5V7M12 22A10 10 0 1 0 12 2A10 10 0 1 0 12 22",
};
export function Navigation({
  links,
  root,
}: {
  links: { id: string; label: string }[];
  root: RefObject<HTMLElement | null>;
}) {
  const [active, setActive] = useState("");
  const [progress, setProgress] = useState(0);
  const [more, setMore] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!more) return;
    const dismiss = (event: Event) => {
      if (event.target instanceof Node && !toggle.current?.closest("nav")?.contains(event.target))
        setMore(false);
    };
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, [more]);
  useEffect(() => {
    let frame = 0;
    const el = root.current;
    if (!el) return;
    const sections = el.querySelectorAll<HTMLElement>("section[id]");
    const update = () => {
      frame = 0;
      let current = "";
      for (const section of sections) {
        if (section.getBoundingClientRect().top > window.innerHeight * 0.3) break;
        current = section.id;
      }
      setActive(current);
      const rect = el.getBoundingClientRect();
      setProgress(
        Math.round(100 * Math.max(0, Math.min(1, -rect.top / Math.max(1, rect.height - window.innerHeight)))),
      );
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const observer = new ResizeObserver(schedule);
    observer.observe(el);
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [root, links]);
  const main = links.filter((l) => !["kisah", "panduan"].includes(l.id));
  const extra = links.filter((l) => ["kisah", "panduan"].includes(l.id));
  function link(l: { id: string; label: string }) {
    return (
      <a
        key={l.id}
        href={`#${l.id}`}
        aria-current={active === l.id ? "location" : undefined}
        onClick={() => {
          setActive(l.id);
          setMore(false);
        }}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path d={paths[l.id]} />
        </svg>
        <span>{l.label}</span>
      </a>
    );
  }
  return (
    <InvitationNavigation
      className={s.nav}
      onKeyDown={(e) => {
        if (e.key === "Escape" && more) {
          setMore(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className={s.items}>
        {main.map(link)}
        {extra.length > 0 && (
          <button
            ref={toggle}
            type="button"
            aria-label={more ? "Tutup menu Lainnya" : "Buka menu Lainnya"}
            aria-current={!more && extra.some((l) => l.id === active) ? "location" : undefined}
            aria-expanded={more}
            aria-controls="minimalist-extra"
            onClick={() => setMore((v) => !v)}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M4 6H20M4 12H20M4 18H20" />
            </svg>
            <span>Lainnya</span>
          </button>
        )}
      </div>
      <div className={s.extra} hidden={!more} id="minimalist-extra">
        {extra.map(link)}
      </div>
      <div className={s.track} role="progressbar" aria-label="Progres membaca" aria-valuenow={progress}>
        <i style={{ width: `${progress}%` }} />
      </div>
    </InvitationNavigation>
  );
}
