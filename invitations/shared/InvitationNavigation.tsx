"use client";
import { useEffect, useRef, useState, type ComponentProps } from "react";

export function InvitationNavigation(props: ComponentProps<"nav">) {
  return <nav aria-label="Bagian undangan" data-invitation-nav onClick={event=>{
    const link = event.target instanceof Element && event.target.closest("a[href^='#']");
    if (!(link instanceof HTMLAnchorElement)) return;
    const section = document.getElementById(link.hash.slice(1));
    if (section) { section.tabIndex = -1; section.focus({preventScroll:true}); }
  }} {...props}/>;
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
    const nav = root.current.querySelector("nav");
    if (!nav) return;
    const sections = Array.from(root.current.querySelectorAll("section[id],footer[id]"));
    let frame = 0;
    function update() {
      frame = 0;
      const threshold = Math.max(nav!.getBoundingClientRect().bottom + 2, window.innerHeight * .18);
      let current = "";
      for (const section of sections) {
        if (section.getBoundingClientRect().top > threshold) break;
        current = section.id;
      }
      setActiveSection(current);
    }
    function schedule() { if (!frame) frame = requestAnimationFrame(update); }
    schedule();
    window.addEventListener("scroll",schedule,{passive:true});
    window.addEventListener("resize",schedule);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll",schedule); window.removeEventListener("resize",schedule); };
  }, [open, root]);
  return { activeSection, mobileMenu, setMobileMenu, menuButton, closeMenu: () => setMobileMenu(false) };
}
