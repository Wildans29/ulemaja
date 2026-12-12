"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { dateLabel, type InvitationData } from "../../types";
import { InvitationCover } from "../../shared/InvitationCover";
import { Navigation } from "./Navigation";
import { Monogram } from "./Signature";
import { Countdown } from "../../shared/Countdown";
import { EventDetails, VenueMap } from "../../shared/EventDetails";
import { Gallery, GalleryImage } from "../../shared/Gallery";
import { Music, type MusicHandle } from "./Music";
import { GuestGuide } from "./GuestGuide";
import { LoveStory } from "./LoveStory";
import { experienceLinks } from "../../shared/experience";
import { ScrollReveal } from "../../shared/ScrollReveal";
import { WeddingGift } from "./WeddingGift";
import { giftMethods } from "../../shared/gift";
import { InvitationFooter, brandTagline } from "../../shared/InvitationFooter";
import { Responses } from "./Responses";
import s from "./minimalist.module.css";

export default function Template({ data, number }: { data: InvitationData; number: string }) {
  const { visible: v, metadata: m } = data;

  const [didOpen, setOpen] = useState(false);
  const opened = didOpen || !v.cover;

  const root = useRef<HTMLElement>(null);
  const musicRef = useRef<MusicHandle>(null);

  useEffect(() => {
    if (opened)
      (root.current?.querySelector<HTMLElement>("h1") ?? root.current)?.focus({ preventScroll: true });
  }, [opened]);

  useEffect(() => {
    const container = root.current;
    const closing = container?.querySelector(":scope > footer");
    if (!opened || !container || !closing || !("IntersectionObserver" in window)) return;
    // Let the photograph pass uninterrupted; the dock returns below the credits.
    const observer = new IntersectionObserver(
      ([entry]) => container.toggleAttribute("data-closing", entry.isIntersecting),
      { rootMargin: "0px 0px -144px" },
    );
    observer.observe(closing);
    return () => {
      observer.disconnect();
      container.removeAttribute("data-closing");
    };
  }, [opened, v.closing, v.branding]);

  const [story, guide] = experienceLinks(data);

  const date = dateLabel(data);
  const numericDate = dateLabel(data, true);
  const hero = data.coupleImage ?? data.cover;

  const monogram = data.people.map((person) => person.shortName[0]).join(" / ");

  const tokens = {
    "--paper": data.theme.paper,
    "--ink": data.theme.ink,
    "--accent": data.theme.accent,
    "--display": data.theme.displayFont,
  } as CSSProperties;

  const links = [
    { id: "mempelai", label: "Mempelai", show: v.couple },
    story,
    {
      id: "acara",
      label: "Acara",
      show: v.events || v.maps,
    },
    guide,
    {
      id: "galeri",
      label: "Galeri",
      show: v.gallery && data.gallery.length,
    },
    {
      id: "rsvp",
      label: v.rsvp ? "RSVP" : "Ucapan",
      show: v.rsvp || v.guestbook,
    },
    {
      id: "hadiah",
      label: "Hadiah",
      show: giftMethods(data),
    },
  ].filter((link) => link.show);

  return (
    <main
      ref={root}
      className={s.root}
      style={tokens}
      tabIndex={-1}
      onClickCapture={(event) => {
        if (
          !opened &&
          event.target instanceof Element &&
          event.target.closest("button[data-open-invitation]")
        )
          void musicRef.current?.play();
      }}
    >
      {v.music && <Music ref={musicRef} music={data.music} opened={opened} />}
      {!opened ? (
        <InvitationCover className={s.cover} onOpen={() => setOpen(true)} doors>
          <div className={s.coverInner}>
            <header className={s.masthead}>
              <span>THE WEDDING EDITION</span>
              <span>Nº {number}</span>
            </header>

            <div className={s.coverTitle}>
              <small>AN INTIMATE CELEBRATION</small>
              <Monogram data={data} />

              <h1>{m.subject}</h1>

              <div className={s.coverSubtitle}>
                <span>A story in simplicity.</span>
                <span>{numericDate}</span>
              </div>
            </div>

            <figure className={s.coverPhoto}>
              <Image
                fill
                preload
                sizes="(min-width: 512px) 448px, 86vw"
                src={data.cover.src}
                alt={data.cover.alt}
                style={{ objectPosition: data.cover.objectPosition }}
              />

              <figcaption>
                <span>THE ART OF TOGETHERNESS</span>
                <span>01 / 06</span>
              </figcaption>
            </figure>

            <div className={s.coverBottom}>
              <div>
                <small>PERSONAL INVITATION FOR</small>
                <p>{data.guest.name}</p>
              </div>

              <button type="button" data-open-invitation className={s.openButton}>
                Buka Undangan
                <span aria-hidden="true">↗</span>
              </button>
            </div>

            <footer className={s.coverFooter}>
              {v.branding && <span>ULEMAJA / STUDIO</span>}
              <span>PRIVATE EDITION</span>
            </footer>
          </div>
        </InvitationCover>
      ) : (
        <>
          <ScrollReveal root={root} />

          {/* FLOATING NAVIGATION */}

          {v.navigation && links.length > 0 && <Navigation links={links} root={root} />}

          {/* EDITORIAL HERO */}

          {v.hero && (
            <section className={s.hero} data-showcase="content">
              <div className={s.heroCopy}>
                <div className={s.chapter}>
                  <span>01 / THE BEGINNING</span>
                  <span>EST. {data.eventDate.slice(0, 4)}</span>
                </div>

                <p className={s.eyebrow}>Together, in every way.</p>

                <h1 tabIndex={-1}>{m.subject}</h1>

                <p className={s.heroItalic}>A story in simplicity.</p>

                <p className={s.heroDescription}>{m.story}</p>

                <time dateTime={data.eventDate}>
                  {date} — {data.venue.city}
                </time>
              </div>

              <figure className={s.heroPhoto}>
                <Image
                  width={1600}
                  height={1067}
                  loading="eager"
                  sizes="(max-width:760px) 88vw, (min-width:1240px) 560px, 46vw"
                  src={hero.src}
                  alt={hero.alt}
                  style={{ objectPosition: hero.objectPosition }}
                />

                <figcaption>
                  <span>FIG. 01 — TOGETHER</span>
                  <span>{monogram}</span>
                </figcaption>
              </figure>
            </section>
          )}

          {/* QUOTE */}

          {v.quote && (
            <section className={s.quote}>
              <small>A NOTE FROM US</small>

              <span className={s.quoteMark} aria-hidden="true">
                “
              </span>

              <blockquote>{data.quote}</blockquote>

              <div className={s.shortRule} />

              <p>{m.subject}</p>
            </section>
          )}

          {/* COUPLE PROFILE */}

          {v.couple && (
            <section id="mempelai" className={s.people}>
              <div className={s.sectionHeading}>
                <small>02 / THE PEOPLE</small>
                <h2>
                  Two lives.
                  <em>One story.</em>
                </h2>
              </div>

              <div className={s.portraitGrid}>
                {data.people.map((person, index) => {
                  const parents = [person.parents?.father?.trim(), person.parents?.mother?.trim()]
                    .filter(Boolean)
                    .join(" & ");
                  const handle = person.instagram?.trim().replace(/^@/, "");
                  return (
                    <article key={person.name} className={s.portrait}>
                      <div className={s.portraitNumber}>PORTRAIT / {String(index + 1).padStart(2, "0")}</div>

                      {person.portrait && (
                        <figure className="reveal-on-scroll">
                          <Image
                            src={person.portrait.src}
                            alt={person.portrait.alt}
                            width={600}
                            height={850}
                            sizes="(max-width:760px) 75vw, (min-width:1240px) 500px, 41vw"
                            style={{ objectPosition: person.portrait.objectPosition }}
                          />
                        </figure>
                      )}

                      <div className={s.personInfo}>
                        {person.role && <small>{person.role}</small>}
                        <h3>{person.name || person.shortName}</h3>

                        {parents && <p>Orang tua: {parents}</p>}
                        {handle && /^[\w.]{1,30}$/.test(handle) && (
                          <a
                            href={`https://www.instagram.com/${handle}/`}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            @{handle} ↗
                          </a>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          {/* LOVE STORY */}

          <LoveStory data={data} />

          {/* COUNTDOWN */}

          {v.countdown && (
            <section className={s.count}>
              <small>03 / THE COUNTDOWN</small>

              <h2>
                Until we say
                <em> I do.</em>
              </h2>

              <Countdown date={data.eventDate} end={data.eventEnd} timeZone={data.timeZone}>
                {({ days, hours, minutes, seconds }) => (
                  <div className={s.clock} role="timer">
                    {[
                      ["Hari", days],
                      ["Jam", hours],
                      ["Menit", minutes],
                      ["Detik", seconds],
                    ].map(([label, value]) => (
                      <div key={label} className={s.clockItem}>
                        <b key={value}>{String(value).padStart(2, "0")}</b>
                        <span>{label}</span>
                      </div>
                    ))}
                  </div>
                )}
              </Countdown>

              <p className={s.countDate}>{date}</p>
            </section>
          )}

          {/* EVENT DETAILS */}

          {(v.events || v.maps) && (
            <section id="acara" className={s.events}>
              <div className={s.sectionHeading}>
                <small>04 / THE CELEBRATION</small>

                <h2>
                  A day to
                  <em>remember.</em>
                </h2>

                <p>{date}</p>
              </div>

              {v.events && (
                <EventDetails schedules={data.schedules}>
                  {(event, index) => (
                    <article className={s.eventRow} key={`${index}-${event.title}`}>
                      <span className={s.eventIndex}>{String(index + 1).padStart(2, "0")}</span>

                      <div>
                        <small>{index === 0 ? "THE CEREMONY" : "THE CELEBRATION"}</small>
                        <h3>{event.title}</h3>
                        {event.caption && <p>{event.caption}</p>}
                      </div>

                      <p className={s.eventTime}>{event.time}</p>
                    </article>
                  )}
                </EventDetails>
              )}

              <div className={s.venue}>
                <small>THE LOCATION</small>
                <h3>{data.venue.name}</h3>
                <p>{data.venue.address}</p>

                {v.maps && <VenueMap venue={data.venue} />}
              </div>
            </section>
          )}

          <GuestGuide data={data} />

          {/* EDITORIAL GALLERY */}

          {v.gallery && data.gallery.length > 0 && (
            <Gallery images={data.gallery} fullscreen>
              {({ open }) => (
                <section id="galeri" className={s.album}>
                  <div className={s.sectionHeading}>
                    <small>05 / THE ARCHIVE</small>

                    <h2>
                      Moments
                      <em>in monochrome.</em>
                    </h2>

                    <p>{data.galleryTitle}</p>
                  </div>

                  <div className={s.galleryGrid}>
                    {data.gallery.map((photo, index) => (
                      <button
                        key={photo.src}
                        type="button"
                        className={s.galleryItem}
                        onClick={(event) => open(index, event.currentTarget)}
                        aria-label={`Perbesar ${photo.title}`}
                      >
                        <div className={s.galleryPhoto}>
                          <GalleryImage
                            width={600}
                            height={900}
                            sizes={
                              index % 3 === 0
                                ? "(min-width:1240px) 1088px, 88vw"
                                : "(min-width:1240px) 532px, 43vw"
                            }
                            src={photo.src}
                            alt={photo.alt}
                            style={{ objectPosition: photo.objectPosition }}
                          />

                          <span className={s.zoom}>↗</span>
                        </div>

                        <div className={s.galleryCaption}>
                          <span>FIG. {String(index + 1).padStart(2, "0")}</span>
                          <span>{photo.title}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </section>
              )}
            </Gallery>
          )}

          {/* RSVP & GUESTBOOK */}

          {(v.rsvp || v.guestbook) && <Responses data={data} />}

          {/* WEDDING GIFT */}

          <WeddingGift data={data} />

          {/* BACK COVER */}

          {(v.closing || v.branding) && (
            <InvitationFooter className={s.end}>
              {v.closing && data.closingImage && (
                <div className={s.endPhoto}>
                  <Image
                    fill
                    sizes="100vw"
                    src={data.closingImage.src}
                    alt={data.closingImage.alt}
                    style={{ objectPosition: data.closingImage.objectPosition }}
                  />
                </div>
              )}
              <div className={s.endTop}>
                <span>THE WEDDING EDITION</span>
                <span>FINAL PAGE</span>
              </div>

              {v.closing && (
                <div className="reveal-on-scroll">
                  <small>WITH LOVE, ALWAYS.</small>

                  <h2>{m.subject}</h2>
                  {data.closingQuote && <blockquote>“{data.closingQuote}”</blockquote>}

                  <p>{data.closing}</p>

                  <Monogram data={data} />
                </div>
              )}

              <div className={s.endBottom}>
                {v.branding && (
                  <div>
                    <strong>ULEMAJA.</strong>
                    <p>{brandTagline}</p>
                  </div>
                )}

                <Link href="/templates">Kembali ke koleksi ↗</Link>
              </div>
            </InvitationFooter>
          )}
        </>
      )}
    </main>
  );
}
