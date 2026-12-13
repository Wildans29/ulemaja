"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { InvitationData } from "../../types";
import { invitationLinks } from "./sections";
import { FloatingDock } from "../../shared/FloatingDock";
import { InvitationSoundtrack, type MusicHandle } from "../../shared/InvitationSoundtrack";
import { ScrollReveal } from "../../shared/ScrollReveal";
import { brandTagline, InvitationFooter } from "../../shared/InvitationFooter";
import { Atmosphere, Cover, Divider, Gunungan, Hero, Monogram, Painting } from "./Scenery";
import { Album, Ceremony, Clock, Guide, Portraits, Story } from "./Journey";
import { GuestLetter, GiftLetter } from "./GuestLetter";
import s from "./heritage.module.css";
import controls from "./controls.module.css";

const paths = {
  pendopo: "M2 12Q9 9 10 4h4q1 5 8 8ZM5 12v8m14-8v8M2 20h20M9 20v-5h6v5",
  mempelai: "M12 18a6 6 0 1 1 0-8 6 6 0 1 1 0 8Zm0-8q5 4 0 8-5-4 0-8ZM9 3l3 3 3-3",
  kisah: "M12 7Q9 4 3 5v14q6-1 9 2 3-3 9-2V5q-6-1-9 2v14",
  acara: "M3 6h18v15H3ZM3 11h18M8 3v5m8-5v5m-6 8 2-2 2 2-2 2Z",
  panduan: "M12 2a10 10 0 1 0 .1 0M8 16l2-6 6-2-2 6Z",
  galeri: "M3 21V11C3 6 9 4 12 2c3 2 9 4 9 9v10ZM3 18l6-6 5 5 3-3 4 4M14 9h2",
  rsvp: "M2 6h20v14H2ZM2 6l10 8L22 6M2 20l7-8m6 0 7 8",
  ucapan: "M3 4h18v13H9l-5 5V4m4 5h8m-8 4h5",
  hadiah: "M4 10h16v11H4ZM2 6h20v4H2Zm10 0v15M12 6C4 6 6-2 12 6c6-8 8 0 0 0",
};

export default function Template({ data }: { data: InvitationData }) {
  const v = data.visible;
  const [stage, setStage] = useState<"cover" | "opening" | "open">(v.cover ? "cover" : "open");
  const root = useRef<HTMLElement>(null);
  const player = useRef<MusicHandle>(null);
  const openingTimer = useRef<number | null>(null);
  const links = invitationLinks(data);
  const visible = new Set(links.map((link) => link.id));
  const opened = stage === "open";
  const tokens = {
    "--java-paper": data.theme.paper,
    "--java-teak": data.theme.ink,
    "--java-gold": data.theme.accent,
    "--display": data.theme.displayFont,
  } as CSSProperties;

  function open() {
    if (openingTimer.current !== null) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduced) openingTimer.current = window.setTimeout(() => setStage("open"), 2450);
    void player.current?.play();
    window.scrollTo({ top: 0, behavior: "instant" });
    setStage(reduced ? "open" : "opening");
  }
  useEffect(() => {
    return () => {
      if (openingTimer.current !== null) window.clearTimeout(openingTimer.current);
    };
  }, []);
  useEffect(() => {
    const el = root.current;
    if (!opened || !el) return;
    (el.querySelector<HTMLElement>("h1") ?? el).focus({ preventScroll: true });
    const end = el.querySelector("footer");
    if (!end || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => el.toggleAttribute("data-closing", entry.isIntersecting),
      { rootMargin: "0px 0px -145px" },
    );
    observer.observe(end);
    return () => {
      observer.disconnect();
      el.removeAttribute("data-closing");
    };
  }, [opened, v.closing, v.branding]);

  return (
    <main tabIndex={-1} ref={root} className={s.root} style={tokens}>
      {v.music && <InvitationSoundtrack ref={player} music={data.music} opened={opened} styles={controls} />}
      {!opened && <Cover data={data} opening={stage === "opening"} open={open} />}
      {opened && <ScrollReveal root={root} />}
      {opened && v.navigation && links.length > 0 && (
        <FloatingDock
          links={links}
          root={root}
          styles={controls}
          paths={paths}
          extraIds={["pendopo", "kisah", "panduan", "ucapan"]}
          menuId="java-extra"
        />
      )}
      {stage !== "cover" && (
        <div inert={!opened} data-entering={!opened}>
          {v.hero && <Hero data={data} />}
          {v.quote && data.quote && (
            <section className={s.quote}>
              <Gunungan />
              <blockquote>“{data.quote}”</blockquote>
              <Divider />
            </section>
          )}
          {visible.has("mempelai") && <Portraits data={data} />}
          {visible.has("kisah") && <Story data={data} />}
          {v.countdown && <Clock data={data} />}
          {visible.has("acara") && <Ceremony data={data} />}
          {visible.has("panduan") && <Guide data={data} />}
          {visible.has("galeri") && <Album data={data} />}
          <GuestLetter data={data} />
          <GiftLetter data={data} />
          {(v.closing || v.branding) && (
            <InvitationFooter className={s.end}>
              {v.closing && (
                <>
                  {data.closingImage && (
                    <figure>
                      <Painting art={data.closingImage} sizes="100vw" />
                    </figure>
                  )}
                  <Atmosphere />
                  <Gunungan />
                  <h2>Matur Nuwun</h2>
                  <p>{data.closing}</p>
                  <p className={s.names}>{data.metadata.subject}</p>
                  <Monogram data={data} />
                </>
              )}
              {v.branding && (
                <div className={s.brand}>
                  <strong>ULEMAJA</strong>
                  <p>{brandTagline}</p>
                </div>
              )}
              <Link href="/templates">Kembali ke koleksi</Link>
            </InvitationFooter>
          )}
        </div>
      )}
    </main>
  );
}
