"use client";
import { useEffect, useRef, type ReactNode } from "react";

export function InvitationCover({ className, onOpen, children, doors = false }: {
  className: string; onOpen: () => void; children: ReactNode; doors?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  const animation = useRef<Animation | null>(null);
  useEffect(() => () => animation.current?.cancel(), []);
  useEffect(() => {
    const before = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = before; };
  }, []);
  async function open() {
    if (animation.current) return;
    if (ref.current?.animate && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      ref.current.dataset.opening = "true";
      animation.current = ref.current.animate([{ opacity: 1, offset: doors ? .45 : 0 }, { opacity: 0 }], { duration: doors ? 800 : 240, fill: "forwards" });
      try { await animation.current.finished; } catch { return; }
    }
    onOpen();
  }
  return <section ref={ref} data-showcase="cover" aria-label="Sampul undangan" className={className} onClick={event => {
    if (event.target instanceof Element && event.target.closest("button[data-open-invitation]")) void open();
  }}>{children}</section>;
}
