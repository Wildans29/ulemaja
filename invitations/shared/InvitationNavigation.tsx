"use client";
import { useEffect, useRef, useState, type ComponentProps } from "react";

export function InvitationNavigation(props: ComponentProps<"nav">) {
  return <nav aria-label="Bagian undangan" data-invitation-nav {...props}/>;
}

export function useInvitationNavigation(open: boolean, root: React.RefObject<HTMLElement | null>) {
  const [activeSection, setActiveSection] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!activeSection) return;
    const nav = root.current?.querySelector<HTMLElement>("[data-invitation-nav]");
    if (!nav || nav.scrollWidth <= nav.clientWidth) return;
    const link = nav.querySelector('a[aria-current="location"]');
    if (!link) return;
    const bounds = nav.getBoundingClientRect(), item = link.getBoundingClientRect();
    if (item.left < bounds.left || item.right > bounds.right) nav.scrollLeft += item.left - bounds.left;
  },[activeSection,root]);
  useEffect(() => {
    if (!open || !root.current) return;
    const target = root.current.querySelector<HTMLElement>('nav a, h1') ?? root.current;
    target.focus({ preventScroll: true });
    if (!("IntersectionObserver" in window)) return;
    const sections = root.current.querySelectorAll("section[id],footer[id]");
    let observer: IntersectionObserver;
    function observe() {
      observer?.disconnect();
      const height = window.innerHeight;
      observer = new IntersectionObserver(entries => {
        for (const entry of entries) if (entry.isIntersecting) setActiveSection(entry.target.id);
      }, { rootMargin: `-${Math.round(height * .18)}px 0px -${Math.round(height * .78)}px 0px` });
      sections.forEach(el => observer.observe(el));
    }
    observe();
    window.addEventListener("resize",observe);
    return () => { observer.disconnect(); window.removeEventListener("resize",observe); };
  }, [open, root]);
  return { activeSection, mobileMenu, setMobileMenu, menuButton, closeMenu: () => setMobileMenu(false) };
}
