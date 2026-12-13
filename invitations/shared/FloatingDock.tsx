"use client";
import { useEffect, useState, useRef, type RefObject } from "react";
import { InvitationNavigation } from "./InvitationNavigation";
export type DockProps = {
  links: { id: string; label: string }[];
  root: RefObject<HTMLElement | null>;
};
export function FloatingDock({
  links,
  root,
  styles: s,
  paths,
  extraIds,
  menuId,
}: DockProps & {
  styles: Record<string, string>;
  paths: Record<string, string>;
  extraIds: string[];
  menuId: string;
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
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(schedule);
    observer?.observe(el);
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      observer?.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [root, links]);
  const main = links.filter((l) => !extraIds.includes(l.id));
  const extra = links.filter((l) => extraIds.includes(l.id));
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
            aria-controls={menuId}
            onClick={() => setMore((v) => !v)}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M4 6H20M4 12H20M4 18H20" />
            </svg>
            <span>Lainnya</span>
          </button>
        )}
      </div>
      <div className={s.extra} hidden={!more} id={menuId}>
        {extra.map(link)}
      </div>
      <div className={s.track} role="progressbar" aria-label="Progres membaca" aria-valuenow={progress}>
        <i style={{ width: `${progress}%` }} />
      </div>
    </InvitationNavigation>
  );
}
