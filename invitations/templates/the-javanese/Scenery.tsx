import { useEffect, useRef } from "react";
import Image from "next/image";
import type { InvitationData, InvitationImage } from "../../types";
import { dateLabel } from "../../types";
import { GalleryImage } from "../../shared/Gallery";
import s from "./heritage.module.css";

export function Gunungan() {
  return <span className={s.seal} aria-hidden="true" />;
}

export function Divider() {
  return (
    <svg aria-hidden="true" className={s.divider} viewBox="0 0 220 24" fill="none" stroke="currentColor">
      <path d="M1 12h64c19 0 19-12 31-7 7 3 0 10-3 5m-33 2c19 0 30 14 42 3M219 12h-64c-19 0-19-12-31-7-7 3 0 10 3 5m33 2c-19 0-30 14-42 3" />
      <path d="M110 1q-11 10 0 22 11-12 0-22ZM110 17Q102 16 101 8q9 1 9 9 0-8 9-9-1 8-9 9Z" />
      <path fill="currentColor" d="M45 9l4 3-4 3-4-3zm130 0 4 3-4 3-4-3z" />
    </svg>
  );
}

export function Monogram({ data }: { data: InvitationData }) {
  const letters = data.people
    .slice(0, 2)
    .map((person) => Array.from(person.shortName.trim() || person.name.trim())[0])
    .join(" · ");
  return letters ? (
    <span aria-hidden="true" className={s.monogram}>
      {letters}
    </span>
  ) : null;
}

export function Painting({
  art,
  sizes,
  eager = false,
}: {
  art: InvitationImage;
  sizes: string;
  eager?: boolean;
}) {
  return (
    <GalleryImage
      src={art.src}
      alt={art.alt}
      fill
      sizes={sizes}
      loading={eager ? "eager" : "lazy"}
      style={{ objectFit: "cover", objectPosition: art.objectPosition }}
    />
  );
}

export function Atmosphere() {
  const layer = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = layer.current;
    if (!node) return;
    let visible = true;
    const sync = () => node.toggleAttribute("data-paused", document.hidden || !visible);
    const observer =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            sync();
          })
        : null;
    observer?.observe(node);
    document.addEventListener("visibilitychange", sync);
    sync();
    return () => {
      observer?.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);
  return (
    <div ref={layer} className={s.air} aria-hidden="true">
      <div className={s.mist} />
      <div className={s.sun} />
      <div className={s.flowers} />
      {Array.from({ length: 9 }, (_, i) => (
        <i
          key={i}
          style={{
            left: `${4 + 11 * i}%`,
            animationDelay: `-${i * 2.7}s`,
            animationDuration: `${12 + (i % 5)}s`,
          }}
        />
      ))}
    </div>
  );
}

export function Cover({ data, opening, open }: { data: InvitationData; opening: boolean; open: () => void }) {
  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);
  return (
    <section className={s.cover} data-showcase="cover" data-opening={opening} aria-label="Sampul undangan">
      <div className={s.stage}>
        <div className={s.garden}>
          <Image
            src={data.cover.src}
            alt={data.cover.alt}
            fill
            preload
            sizes="(max-width:600px) 100vw, 60vh"
            style={{ objectPosition: data.cover.objectPosition }}
          />
        </div>
        <Atmosphere />
        <div className={s.invite}>
          <Gunungan />
          <p className={s.label}>
            {data.metadata.intro} · {data.venue.city}
          </p>
          <h1>{data.metadata.subject}</h1>
          <Divider />
          <time dateTime={data.eventDate}>{dateLabel(data)}</time>
          <p className={s.honour}>Kepada Yth.</p>
          <p className={s.guest}>{data.guest.name}</p>
          <button type="button" disabled={opening} data-open-invitation onClick={open}>
            <svg
              viewBox="0 0 24 24"
              width="20"
              height="20"
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
            >
              <rect x="2" y="5" width="20" height="14" rx="2" />
              <path d="m3 6 9 8 9-8M3 18l6-6m12 6-6-6" />
            </svg>
            Buka Undangan
          </button>
        </div>
      </div>
    </section>
  );
}

export function Hero({ data }: { data: InvitationData }) {
  return (
    <section id="pendopo" data-showcase="content" className={s.hero}>
      <div className={s.welcome}>
        <Gunungan />
        <p className={s.label}>
          {data.metadata.intro} · {data.venue.city}
        </p>
        <h1 tabIndex={-1}>{data.metadata.subject}</h1>
        <Divider />
        <p>{data.metadata.story}</p>
        <time dateTime={data.eventDate}>{dateLabel(data)}</time>
      </div>
      {data.coupleImage && (
        <figure className={s.couple}>
          <Painting art={data.coupleImage} sizes="(max-width:760px) 84vw, 480px" eager />
        </figure>
      )}
    </section>
  );
}
