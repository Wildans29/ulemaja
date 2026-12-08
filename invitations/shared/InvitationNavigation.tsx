"use client";
import { useEffect, useRef, useState, type ComponentProps } from "react";

export function InvitationNavigation(props: ComponentProps<"nav">) {
  return <nav aria-label="Bagian undangan" {...props}/>;
}

export function useInvitationNavigation(open: boolean, root: React.RefObject<HTMLElement | null>) {
  const [activeSection, setActiveSection] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open || !root.current) return;
    const target = root.current.querySelector<HTMLElement>('nav a, h1') ?? root.current;
    target.focus({ preventScroll: true });
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setActiveSection(entry.target.id);
    }, { rootMargin: "-18% 0px -80% 0px" });
    root.current.querySelectorAll("section,footer").forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [open, root]);
  return { activeSection, mobileMenu, setMobileMenu, menuButton, closeMenu: () => setMobileMenu(false) };
}
