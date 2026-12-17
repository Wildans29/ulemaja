"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { InvitationSoundtrack, type MusicHandle } from "../../shared/InvitationSoundtrack";
import { FloatingDock } from "../../shared/FloatingDock";
import { ScrollReveal } from "../../shared/ScrollReveal";
import { InvitationFooter, brandTagline } from "../../shared/InvitationFooter";
import { experienceLinks } from "../../shared/experience";
import { giftMethods } from "../../shared/gift";
import { Hero, Landscape, Monogram, ForestScene, Photo, theme, type Props } from "./Forest";
import { People, Clock, Events, Story, Album, Guide } from "./Chapters";
import { Gifts, Letters } from "./Letters";
import s from "./enchanted.module.css";
import c from "./controls.module.css";

const paths = {
  home: "M12 2 2 11h3v10h14V11h3ZM9 21v-8h6v8",
  mempelai: "M8 8a6 6 0 1 0 .1 0M16 8a6 6 0 1 0 .1 0M9 4l3-2 3 2-3 3z",
  acara: "M3 5h18v16H3zM3 10h18M8 3v4m8-4v4M9 15l2 2 4-4",
  kisah: "M12 7Q8 3 2 5v14q6-2 10 2 4-4 10-2V5Q16 3 12 7v14",
  panduan: "M12 2a10 10 0 1 0 .1 0M8 16l2-6 6-2-2 6z",
  galeri: "M3 20V9a9 7 0 1 1 18 0v11ZM3 18l7-7 6 6 5-5M15 8a1 1 0 1 0 .1 0",
  hadiah: "M3 12h18v9H3zM2 8h20v4H2zM12 21V8C1 8 6-3 12 8c6-11 11 0 0 0",
  rsvp: "M2 5h20v14H2zM2 6l10 8L22 6",
  ucapan: "M2 4h20v14H9l-6 4v-4H2zM6 9h12M6 13h8",
};
export default function Template({ data }: Props) {
  const v = data.visible;
  const [stage, setStage] = useState<"cover" | "entering" | "open">(v.cover ? "cover" : "open");
  const root = useRef<HTMLElement>(null);
  const music = useRef<MusicHandle>(null);
  const entering = useRef(false);
  const opened = stage === "open";
  function enter() {
    if (entering.current) return;
    entering.current = true;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    void music.current?.play();
    window.scrollTo({ top: 0, behavior: "instant" });
    setStage(reduce ? "open" : "entering");
  }
  useEffect(() => {
    if (stage !== "entering") return;
    let timer: number | undefined;
    let started = 0, remaining = 3180;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    function sync() {
      if (timer !== undefined) {
        clearTimeout(timer); timer = undefined;
        remaining -= performance.now() - started;
      }
      root.current?.toggleAttribute("data-suspended",document.hidden);
      if (reduce.matches) { setStage("open"); return; }
      if (document.hidden) return;
      started = performance.now();
      timer = window.setTimeout(() => { timer = undefined; setStage("open"); }, Math.max(0,remaining));
    }
    sync();
    document.addEventListener("visibilitychange",sync);
    reduce.addEventListener("change",sync);
    const el = root.current;
    return () => {
      clearTimeout(timer); entering.current = false;
      el?.removeAttribute("data-suspended");
      document.removeEventListener("visibilitychange",sync);
      reduce.removeEventListener("change",sync);
    };
  },[stage]);
  useEffect(() => {
    if (opened) {
      const el = root.current;
      if (el) (el.querySelector<HTMLElement>("h1") ?? el).focus({ preventScroll: true });
      return;
    }
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [opened]);
  const [story, guide] = experienceLinks(data);
  const links = [
    { id: "home", label: "Awal", show: v.hero },
    { id: "mempelai", label: "Mempelai", show: v.couple && data.people.length },
    { id: "acara", label: "Acara", show: v.events || v.maps },
    guide,
    story,
    { id: "galeri", label: "Galeri", show: v.gallery && data.gallery.length },
    { id: "rsvp", label: "RSVP", show: v.rsvp },
    { id: "ucapan", label: "Ucapan", show: v.guestbook },
    { id: "hadiah", label: "Hadiah", show: !!giftMethods(data) },
  ].filter((l) => l.show);
  const visible = new Set(links.map((l) => l.id));
  return (
    <main ref={root} tabIndex={-1} style={theme(data)} className={s.root}>
      {v.music && <InvitationSoundtrack ref={music} music={data.music} opened={opened} styles={c} />}
      {!opened && <Landscape data={data} opening={stage === "entering"} enter={enter} />}
      {opened && <ScrollReveal root={root} />}
      {opened && v.navigation && links.length > 0 && (
        <FloatingDock
          root={root}
          links={links}
          paths={paths}
          styles={c}
          extraIds={["home", "kisah", "panduan", "ucapan"]}
          menuId="enchanted-menu"
        />
      )}
      {stage !== "cover" && (
        <div className={s.book} inert={!opened} data-entering={!opened}>
          <Landscape data={data} />
          <div className={s.pages} data-showcase={opened ? "content" : undefined}>
            {v.hero && <Hero data={data} />}
            {opened && <>
            <People data={data} />
            {v.countdown && <Clock data={data} />}
            {visible.has("acara") && <Events data={data} />}
            {visible.has("panduan") && <Guide data={data} />}
            {visible.has("kisah") && <Story data={data} />}
            {visible.has("galeri") && <Album data={data} />}
            <Letters data={data} />
            {visible.has("hadiah") && <Gifts data={data} />}
            {(v.closing || v.branding) && (
              <InvitationFooter className={s.closing}>
                {v.closing && (
                  <>
                    <ForestScene night />
                    <Monogram data={data} />
                    {data.closingImage && (
                      <figure className={`${s.arch} reveal-on-scroll`}>
                        <Photo art={data.closingImage} />
                      </figure>
                    )}
                    <h2>Terima Kasih</h2>
                    <p>{data.closing}</p>
                    <p className={s.signature}>{data.metadata.subject}</p>
                  </>
                )}
                {v.branding && (
                  <div className={s.brand}>
                    <b>ULEMAJA</b>
                    <p>{brandTagline}</p>
                  </div>
                )}
                <Link href="/templates">Kembali ke koleksi</Link>
              </InvitationFooter>
            )}
            </>}
          </div>
        </div>
      )}
    </main>
  );
}
