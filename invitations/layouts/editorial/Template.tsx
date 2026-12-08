"use client";

import Link from "next/link";
import Image from "next/image";
import type { CSSProperties } from "react";
import { dateLabel, type InvitationData } from "../../types";
import { Responses } from "./Responses";
import { EventDetails, GoogleMaps } from "../../shared/EventDetails";
import { Gallery, GalleryImage } from "../../shared/Gallery";
import { Countdown } from "../../shared/Countdown";
import { MusicPlayer } from "../../shared/MusicPlayer";
import { InvitationNavigation } from "../../shared/InvitationNavigation";
import { InvitationFooter, brandTagline } from "../../shared/InvitationFooter";
import styles from "./styles.module.css";
import { WeddingGift } from "../../shared/WeddingGift";
import { giftMethods } from "../../shared/gift";

export default function Template({ data, number }: { data: InvitationData; number: string }) {
  const { metadata, visible: v, templateId: slug } = data;
  const links = [
    { id: "cerita", label: "Cerita", show: v.quote },
    { id: "acara", label: "Acara", show: v.events || v.maps },
    { id: "galeri", label: "Galeri", show: v.gallery && data.gallery.length > 0 },
    { id: "rsvp", label: v.rsvp ? "RSVP" : "Ucapan", show: v.rsvp || v.guestbook },
    { id: "hadiah", label: "Hadiah", show: giftMethods(data) },
  ].filter(link => link.show);
  const theme = { "--paper": data.theme.paper, "--ink": data.theme.ink, "--accent": data.theme.accent, "--display": data.theme.displayFont } as CSSProperties;
  return <main style={theme} className={`${styles.invitation} ${styles[slug]}`}>
    {v.branding && <header className={styles.masthead}>
      <Link href={`/templates/${slug}`} aria-label={`Kembali ke preview ${metadata.name}`}>ULEMAJA<span>.</span></Link>
      <p>INVITATION SERIES <b>/ {number}</b></p>
    </header>}
    {(v.cover || v.hero) && <section data-showcase="cover" className={styles.cover} aria-label={metadata.subject}>
      {v.hero && <div className={styles.lead}>
        <p className={styles.label}>{metadata.category} <span> / </span> {data.theme.name}</p>
        <h1 id="title">{metadata.subject}</h1>
        <p className={styles.intro}>{metadata.intro}</p>
        <p className={styles.dateline}><time dateTime={data.eventDate}>{dateLabel(data)}</time> · {data.venue.city}</p>
        {v.cover && links[0] && <a className={styles.action} href={`#${links[0].id}`}>Buka undangan <span aria-hidden="true">↓</span></a>}
      </div>}
      {v.cover && <figure className={styles.print}>
        <div><Image width={400} height={500} src={data.cover.src} alt={data.cover.alt} className="h-full w-full object-cover" /></div>
        <figcaption><span>Fig. {number}.01</span> {metadata.name}</figcaption>
      </figure>}
    </section>}
    {v.navigation && links.length > 0 && <InvitationNavigation className={styles.nav}>
      {links.map(link => <a key={link.id} href={`#${link.id}`}>{link.label}</a>)}
    </InvitationNavigation>}
    {v.music && <MusicPlayer music={data.music} />}
    {v.quote && <section id="cerita" className={styles.story}>
      <p className={styles.label}>01 / Pengantar</p>
      <h2>{data.quote}</h2><p>{metadata.story}</p>
    </section>}
    {v.couple && <section className={styles.story}>{data.people.map(person => <article key={person.name}><h2>{person.name}</h2>{person.parents && <p>{person.parents.father} &amp; {person.parents.mother}</p>}</article>)}</section>}
    {v.countdown && <section className={styles.story}><Countdown date={data.eventDate}/></section>}
    {(v.events || v.maps) && <section id="acara" className={styles.event}>
      <div><p className={styles.label}>02 / Agenda</p><h2>Waktu &<br/><em>tempat.</em></h2>
        <p>{dateLabel(data)}</p>
      </div>
      <div className={styles.program}>
        {v.events && <EventDetails schedules={data.schedules}>{event => <article key={event.title}><p>{event.time}</p><h3>{event.title}</h3></article>}</EventDetails>}
        <div className={styles.location}><strong>{data.venue.name}</strong><p>{data.venue.address}</p>
          {v.maps && <GoogleMaps venue={data.venue} />}
        </div>
      </div>
    </section>}
    {v.gallery && <Gallery images={data.gallery}>{({ photo, index, select, open }) => <section id="galeri" data-showcase="content" className={styles.gallery}>
      <figure><button type="button" className="block h-full w-full" aria-label={`Perbesar ${photo.title}`} onClick={event => open(index, event.currentTarget)}><GalleryImage width={400} height={500} src={photo.src} alt={photo.alt} className="h-full w-full object-cover" /></button></figure>
      <div><p className={styles.label}>03 / Galeri ilustrasi</p><h2>{data.galleryTitle}</h2>
        <div aria-live="polite" className={styles.caption}><strong>{photo.title}</strong><p>{photo.alt}</p></div>
        <div className={styles.selector} aria-label="Pilih ilustrasi">
          {data.gallery.map(({title},i)=><button type="button" key={title} aria-label={`Lihat ${title}`} aria-pressed={index===i} onClick={()=>select(i)}>0{i+1}</button>)}
        </div>
      </div>
    </section>}</Gallery>}
    {(v.rsvp || v.guestbook) && <Responses data={data}/>}
    <WeddingGift data={data}/>
    {(v.closing || v.branding) && <InvitationFooter className={styles.end}><p className={styles.label}>{metadata.name} / Nº {number}</p>
      {v.closing && <h2>{data.closing}</h2>}{v.branding && <p>ULEMAJA · {brandTagline}</p>}
      <Link href="/templates">Kembali ke koleksi ↗</Link>
    </InvitationFooter>}
  </main>;
}
