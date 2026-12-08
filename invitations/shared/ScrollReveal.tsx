"use client";
import { useEffect, type RefObject } from "react";

export function ScrollReveal({ root }: { root: RefObject<HTMLElement | null> }) {
  useEffect(() => {
    if (!root.current || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    }, { rootMargin: "0px 0px -35px 0px" });
    root.current.querySelectorAll(".reveal-on-scroll").forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [root]);
  return null;
}
