import { useEffect, useRef, type CSSProperties } from "react";
import { dateLabel, type InvitationData, type InvitationImage } from "../../types";
import { GalleryImage } from "../../shared/Gallery";
import s from "./enchanted.module.css";
import f from "./forest.module.css";
import { MoonlitCanvas } from "./MoonlitCanvas";

export type Props = { data: InvitationData };

export function Divider() {
  return (
    <svg className={s.divider} aria-hidden="true" viewBox="0 0 180 24" stroke="currentColor" fill="none">
      <path d="M0 12h54q12 0 17-6m-21 6q21 0 26 7M180 12h-54q-12 0-17-6m21 6q-21 0-26 7M79 12q-6-6-10-1 3 5 10 1m22 0q6-6 10-1-3 5-10 1" />
      <path
        fill="currentColor"
        d="M90 1q1 10 8 11-7 1-8 11-1-10-8-11 7-1 8-11M38 9l3 3-3 3-3-3zm104 0 3 3-3 3-3-3z"
      />
    </svg>
  );
}
export function Monogram({ data }: Props) {
  return (
    <span className={s.monogram} aria-hidden="true">
      {data.people
        .slice(0, 2)
        .map((p) => Array.from(p.shortName.trim() || p.name.trim())[0])
        .join("")}
    </span>
  );
}
export function Photo({ art, eager = false }: { art: InvitationImage; eager?: boolean }) {
  return (
    <GalleryImage
      fill
      src={art.src}
      alt={art.alt}
      loading={eager ? "eager" : "lazy"}
      sizes="(max-width: 560px) 76vw, 430px"
      style={{ objectFit: "cover", objectPosition: art.objectPosition }}
    />
  );
}
export function Butterflies() {
  return (
    <span aria-hidden="true" className={f.flight}>
      <i />
    </span>
  );
}
export function Birds() {
  return (
    <svg aria-hidden="true" className={f.birds} viewBox="0 0 120 60" fill="currentColor">
      <path d="M2 27q14-4 21 5 4-14 21-17-15 7-20 23-9-11-22-11M58 11q8-2 15 3 6-11 20-10-14 5-19 15-5-6-16-8M54 46q10-2 16 4 2-8 13-10-9 5-12 15-6-8-17-9M97 32q7-2 10 1 5-6 12-6-8 4-11 10-7-5-11-5" />
    </svg>
  );
}
export function ForestScene({ night = false }: { night?: boolean }) {
  const layer = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = layer.current;
    if (!node) return;
    let visible = true;
    const sync = () => node.toggleAttribute("data-paused", document.hidden || !visible);
    const observer =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver(([e]) => {
            visible = e.isIntersecting;
            sync();
          });
    observer?.observe(node);
    document.addEventListener("visibilitychange", sync);
    sync();
    return () => {
      observer?.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);
  return (
    <div aria-hidden="true" ref={layer} className={`${f.scene} ${night ? f.night : ""}`}>
      <div className={f.rays} />
      <div className={f.moon} />
      <div className={f.land}>
        <div className={f.distant} />
        <div className={f.near} />
        <div className={f.mist} />
        <div className={f.lake} />
        <div className={f.reflection} />
        <div className={f.haze} />
        <div className={f.shore} />
      </div>
      <div className={f.stag} />
      <Birds />
      <Butterflies />
      {[f.left, f.right, f.topLeft, f.topRight].map((c) => (
        <div key={c} className={`${f.branch} ${c}`}>
          <i />
        </div>
      ))}
      <div className={f.fireflies}>
        {Array.from({ length: 22 }, (_, i) => (
          <i
            key={i}
            style={{
              left: `${(i * 37 + 5) % 99}%`,
              bottom: `${(i * 13 + 3) % 39}%`,
              animationDelay: `-${i * 1.7}s`,
              animationDuration: `${7 + (i % 6)}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}

export function Landscape({ data, opening, enter }: Props & { opening?: boolean; enter?: () => void }) {
  const pair = data.people.slice(0, 2);
  const title =
    pair.length === 2 ? (
      <>
        {pair[0].shortName}
        <span>&amp;</span>
        {pair[1].shortName}
      </>
    ) : (
      data.metadata.subject
    );
  return (
    <div
      className={enter ? f.cover : f.backdrop}
      data-showcase={enter ? "cover" : undefined}
      data-opening={opening}
      aria-hidden={enter ? undefined : true}
    >
      <div className={f.stage}>
        <MoonlitCanvas />
        <Butterflies />
        <div className={f.copy}>
          <p className={s.kicker}>{data.metadata.intro}</p>
          {enter ? <h1 className={f.title}>{title}</h1> : <p className={f.title}>{title}</p>}
          <Divider />
          <time dateTime={data.eventDate}>{dateLabel(data)}</time>
          {enter && (
            <div className={f.recipient}>
              <p>Kepada Yth.</p>
              <strong>{data.guest.name}</strong>
              <button
                type="button"
                className={s.pill}
                onClick={enter}
                disabled={opening}
                data-open-invitation
              >
                <svg
                  width="20"
                  height="18"
                  viewBox="0 0 24 20"
                  aria-hidden="true"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.3"
                >
                  <rect x="1" y="2" width="22" height="16" rx="2" />
                  <path d="m2 4 10 8L22 4M2 17l7-7m13 7-7-7" />
                </svg>
                Buka Undangan
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function Hero({ data }: Props) {
  return (
    <section id="home" className={s.hero}>
      <ForestScene />
      <Monogram data={data} />
      <p className={s.kicker}>{data.metadata.intro}</p>
      <h1 tabIndex={-1}>{data.metadata.subject}</h1>
      <p className={s.full}>{data.people.map((p) => p.name).join(" & ")}</p>
      <time dateTime={data.eventDate}>{dateLabel(data)}</time>
      {data.coupleImage && (
        <figure className={s.arch}>
          <Photo art={data.coupleImage} eager />
        </figure>
      )}
      <span aria-hidden="true" className={s.scroll}>
        Scroll <i />
      </span>
    </section>
  );
}
export function theme(data: InvitationData) {
  return {
    "--ivory": data.theme.paper,
    "--ink": data.theme.ink,
    "--gold": data.theme.accent,
    "--head": data.theme.displayFont,
  } as CSSProperties;
}
