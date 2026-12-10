"use client";
import Link from "next/link";
import { BrandMark } from "./BrandMark";
import { useRef } from "react";
import s from "../app/home.module.css";

const links = [["Koleksi","#templates"],["Fitur","#features"],["Alur","#alur"],["FAQ","#faq"]];
export function HomeNav() {
  const menu = useRef<HTMLDetailsElement>(null);
  const close = () => { if (menu.current) menu.current.open = false; };
  return <header className={s.bar}><Link href="/" className={s.brand}><BrandMark/>ULEMAJA.</Link>
    <nav className={s.desktop} aria-label="Navigasi utama">{links.map(([label,href])=><a key={href} href={href}>{label}</a>)}</nav>
    <details ref={menu} className={s.mobile} onKeyDown={event=>{if(event.key==="Escape"){close();menu.current?.querySelector("summary")?.focus();}}}>
      <summary>Menu</summary><nav aria-label="Navigasi ponsel">{links.map(([label,href])=><a key={href} onClick={close} href={href}>{label}</a>)}</nav>
    </details><Link className={s.navCta} href="/templates">Katalog ↗</Link>
  </header>;
}
