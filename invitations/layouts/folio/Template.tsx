"use client";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type CSSProperties } from "react";
import { dateLabel, type InvitationData } from "../../types";
import { InvitationCover } from "../../shared/InvitationCover";
import { InvitationNavigation, useInvitationNavigation } from "../../shared/InvitationNavigation";
import { Countdown } from "../../shared/Countdown";
import { EventDetails, VenueMap } from "../../shared/EventDetails";
import { Gallery, GalleryImage } from "../../shared/Gallery";
import { MusicPlayer } from "../../shared/MusicPlayer";
import { GuestGuide, LoveStory } from "../../shared/GuestExperience";
import { experienceLinks } from "../../shared/experience";
import { ScrollReveal } from "../../shared/ScrollReveal";
import { WeddingGift } from "../../shared/WeddingGift";
import { giftMethods } from "../../shared/gift";
import { InvitationFooter, brandTagline } from "../../shared/InvitationFooter";
import { Responses } from "../editorial/Responses";
import s from "./folio.module.css";

export default function Template({data, number}: {data: InvitationData; number: string}) {
  const {visible: v, metadata: m} = data;
  const [didOpen, setOpen] = useState(false);
  const opened = didOpen || !v.cover;
  const root = useRef<HTMLElement>(null);
  const {activeSection} = useInvitationNavigation(opened, root);
  const [story,guide] = experienceLinks(data);
  const links = [
    {id:"mempelai", label:"Mempelai", show:v.couple}, story, {id:"acara", label:"Acara", show:v.events || v.maps}, guide,
    {id:"galeri", label:"Galeri", show:v.gallery && data.gallery.length}, {id:"rsvp", label:v.rsvp ? "RSVP" : "Ucapan", show:v.rsvp || v.guestbook},
    {id:"hadiah", label:"Hadiah", show:giftMethods(data)},
  ].filter(link => link.show);
  const tokens = {"--paper":data.theme.paper,"--ink":data.theme.ink,"--accent":data.theme.accent,"--display":data.theme.displayFont} as CSSProperties;
  const monogram = data.people.map(person => person.shortName[0]).join(" · ");
  const date = dateLabel(data);
  return <main className={`${s.root} ${s[data.templateId]}`} ref={root} style={tokens} tabIndex={-1}>
    {!opened ? <InvitationCover onOpen={() => setOpen(true)} className={s.cover}>
      <Image fill sizes="100vw" preload src={data.cover.src} alt={data.cover.alt} className={s.backdrop}/>
      <div className={s.coverCard}><p className={s.eyebrow}>{m.name} / Nº {number}</p><span className={s.monogram}>{monogram}</span>
        <h1>{m.subject}</h1><p>{date}</p><p className={s.recipient}>Untuk {data.guest.name}</p><button type="button" data-open-invitation>Buka Undangan ↗</button>
      </div></InvitationCover> : <>
      <ScrollReveal root={root}/>
      {v.navigation && links.length > 0 && <InvitationNavigation className={s.nav}>{links.map(link => <a key={link.id} href={`#${link.id}`} aria-current={activeSection === link.id ? "location" : undefined}>{link.label}</a>)}</InvitationNavigation>}
      {v.hero && <section className={s.hero} data-showcase="content">
        <figure><Image width={720} height={900} sizes="(min-width:768px) 50vw, 100vw" src={(data.coupleImage ?? data.cover).src} alt={(data.coupleImage ?? data.cover).alt}/></figure>
        <header><small>{m.intro}</small><h1 tabIndex={-1}>{m.subject}</h1><time dateTime={data.eventDate}>{date} · {data.venue.city}</time></header>
      </section>}
      {v.quote && <section className={s.quote}><small>Surat dari kami</small><blockquote>“{data.quote}”</blockquote><p>{m.story}</p></section>}
      {v.couple && <section id="mempelai" className={s.people}>{data.people.map(person => <article key={person.name}>
        {person.portrait && <Image src={person.portrait.src} alt={person.portrait.alt} width={480} height={600}/>}
        <div><small>{person.role}</small><h2>{person.name}</h2>{person.parents && <p>{person.parents.father} &amp; {person.parents.mother}</p>}</div>
      </article>)}</section>}
      <LoveStory data={data}/>
      {v.countdown && <section className={s.count}><small>Menuju hari pernikahan</small><Countdown date={data.eventDate} end={data.eventEnd} timeZone={data.timeZone}>{({days,hours,minutes,seconds}) =>
        <div role="timer">{[["Hari",days],["Jam",hours],["Menit",minutes],["Detik",seconds]].map(([label,value]) => <p key={label}><b key={value}>{value}</b>{label}</p>)}</div>
      }</Countdown></section>}
      {(v.events || v.maps) && <section id="acara" className={s.events}><small>{date}</small><h2>Rangkaian acara</h2>
        {v.events && <EventDetails schedules={data.schedules}>{(event,i) => <article key={`${i}-${event.title}`}><small>Chapter {String(i+1).padStart(2,"0")}</small><h3>{event.title}</h3><p>{event.time}</p></article>}</EventDetails>}
        <h3>{data.venue.name}</h3><p>{data.venue.address}</p>{v.maps && <VenueMap venue={data.venue}/>}
      </section>}
      <GuestGuide data={data}/>
      {v.gallery && <Gallery images={data.gallery}>{({open}) => <section id="galeri" className={s.album}><small>Album keluarga</small><h2>{data.galleryTitle}</h2><div>
        {data.gallery.map((photo,i) => <button key={photo.src} type="button" onClick={event => open(i,event.currentTarget)} aria-label={`Perbesar ${photo.title}`}><GalleryImage width={480} height={600} sizes="(min-width:768px) 28vw, 45vw" src={photo.src} alt={photo.alt}/><span>{photo.title}</span></button>)}
      </div></section>}</Gallery>}
      {(v.rsvp || v.guestbook) && <Responses data={data}/>}
      <WeddingGift data={data}/>
      {(v.closing || v.branding) && <InvitationFooter className={s.end}><span className={s.monogram}>{monogram}</span>
        {v.closing && <><h2>{m.subject}</h2><p>{data.closing}</p></>}{v.branding && <p>ULEMAJA · {brandTagline}</p>}
        <Link href="/templates">Kembali ke koleksi ↗</Link></InvitationFooter>}
      {v.music && <MusicPlayer music={data.music}/>}
    </>}
  </main>;
}
