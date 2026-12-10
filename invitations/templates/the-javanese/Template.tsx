"use client";
import Image from "next/image";
import { useRef, useState, type CSSProperties } from "react";
import { dateLabel, type InvitationData, type InvitationImage } from "../../types";
import { InvitationCover } from "../../shared/InvitationCover";
import { InvitationNavigation, useInvitationNavigation } from "../../shared/InvitationNavigation";
import { Countdown } from "../../shared/Countdown";
import { EventDetails, VenueMap } from "../../shared/EventDetails";
import { Gallery, GalleryImage } from "../../shared/Gallery";
import { Guestbook, RSVPForm, useGuestbook } from "../../shared/Responses";
import { GuestGuide, LoveStory } from "../../shared/GuestExperience";
import { experienceLinks } from "../../shared/experience";
import { ScrollReveal } from "../../shared/ScrollReveal";
import { WeddingGift } from "../../shared/WeddingGift";
import { giftMethods } from "../../shared/gift";
import { MusicPlayer } from "../../shared/MusicPlayer";
import { brandTagline, InvitationFooter } from "../../shared/InvitationFooter";
import styles from "./heritage.module.css";

function Print({ image }: { image: InvitationImage }) {
  return <Image src={image.src} alt={image.alt} width={480} height={600}/>;
}

function Seal() {
  return <span className={styles.seal} aria-hidden="true"/>;
}

export default function Template({ data, number }: { data: InvitationData; number: string }) {
  const v = data.visible;
  const [opened, setOpened] = useState(!v.cover);
  const root = useRef<HTMLElement>(null);
  const { activeSection } = useInvitationNavigation(opened, root);
  const { entries, add } = useGuestbook(data);
  const [notice, setNotice] = useState("");
  const date = dateLabel(data);
  const [story,guide] = experienceLinks(data);
  const links = [
    { id: "pendopo", label: "Home", show: v.hero }, { id: "mempelai", label: "Mempelai", show: v.couple },
    story, { id: "acara", label: "Acara", show: v.events || v.maps }, guide, { id: "galeri", label: "Galeri", show: v.gallery && data.gallery.length },
    { id: "rsvp", label: "RSVP", show: v.rsvp }, { id: "hadiah", label: "Hadiah", show: giftMethods(data) },
    { id: "ucapan", label: "Ucapan", show: v.guestbook },
  ].filter(item => item.show);
  const tokens = { "--paper": data.theme.paper, "--ink": data.theme.ink, "--accent": data.theme.accent, "--display": data.theme.displayFont } as CSSProperties;
  return <main ref={root} tabIndex={-1} className={styles.root} style={tokens}>
    {!opened ? <InvitationCover doors onOpen={() => setOpened(true)} className={styles.cover}>
      <div className={styles.leaf} aria-hidden="true"/><div className={styles.leaf} aria-hidden="true"/>
      <div className={styles.invite}>
        <span className={styles.kicker}>The Javanese · Koleksi {number}</span><Seal/>
        <p className={styles.script}>{data.metadata.intro}</p><h1>{data.metadata.subject}</h1>
        <time dateTime={data.eventDate}>{date}</time><hr/>
        <small>Kepada Yth.</small><p>{data.guest.name}</p>
        <button data-open-invitation type="button">Buka Undangan <span aria-hidden="true"> →</span></button>
      </div>
    </InvitationCover> : <>
      <ScrollReveal root={root}/>
      {v.navigation && links.length > 0 && <InvitationNavigation className={styles.nav}>{links.map(link =>
        <a key={link.id} href={`#${link.id}`} aria-current={activeSection === link.id ? "location" : undefined}>{link.label}</a>
      )}</InvitationNavigation>}
      {v.hero && <section id="pendopo" data-showcase="content" className={styles.hero}>
        <div><Seal/><p className={styles.kicker}>Pawiwahan · {data.venue.city}</p><h1 tabIndex={-1}>{data.metadata.subject}</h1>
          <p>{data.metadata.story}</p><time dateTime={data.eventDate}>{date}</time></div>
        <figure><Print image={data.coupleImage ?? data.cover}/><figcaption>Pelataran · {data.venue.city}</figcaption></figure>
      </section>}
      {v.quote && <section className={styles.quote}><Seal/><blockquote>“{data.quote}”</blockquote></section>}
      {v.couple && <section id="mempelai" className={styles.paper}><p className={styles.kicker}>Pranala keluarga</p><h2>Kedua mempelai</h2>
        <div className={styles.people}>{data.people.map(person => <article key={person.name}>
          {person.portrait && <Print image={person.portrait}/>}<small>{person.role}</small><h3>{person.name}</h3>
          {person.parents && <p>Anak dari {person.parents.father} dan {person.parents.mother}</p>}
        </article>)}</div>
      </section>}
      <LoveStory data={data}/>
      {v.countdown && <section className={styles.dark}><p className={styles.kicker}>Menuju hari bahagia</p><h2>Hitung mundur</h2>
        <Countdown date={data.eventDate} end={data.eventEnd} timeZone={data.timeZone}>{({ days, hours, minutes, seconds }) => <div className={styles.timer} role="timer">
          {[["Hari", days], ["Jam", hours], ["Menit", minutes], ["Detik", seconds]].map(([label,value]) =>
            <div key={label}><b key={value}>{value}</b><small>{label}</small></div>)}
        </div>}</Countdown>
      </section>}
      {(v.events || v.maps) && <section id="acara" className={styles.paper}><p className={styles.kicker}>{date}</p><h2>Rangkaian acara</h2>
        <div className={styles.program}>{v.events && <EventDetails schedules={data.schedules}>{(event,index) =>
          <article key={`${index}-${event.title}`}><small>{event.caption}</small><h3>{event.title}</h3><p>{event.time}</p></article>
        }</EventDetails>}</div>
        <h3>{data.venue.name}</h3><p>{data.venue.address}</p>{v.maps && <VenueMap venue={data.venue}/>}
      </section>}
      <GuestGuide data={data}/>
      {v.gallery && <Gallery images={data.gallery}>{({open}) => <section id="galeri" className={styles.dark}>
        <p className={styles.kicker}>Album keluarga</p><h2>{data.galleryTitle}</h2><div className={styles.gallery}>
          {data.gallery.map((image,index) => <button key={image.src} type="button" onClick={event => open(index,event.currentTarget)} aria-label={`Perbesar ${image.title}`}>
            <GalleryImage width={480} height={600} src={image.src} alt={image.alt}/><span>{image.title}</span></button>)}
        </div></section>}</Gallery>}
      {v.rsvp && <section id="rsvp" className={styles.paper}><p className={styles.kicker}>Konfirmasi kehadiran</p><h2>Apakah Anda hadir?</h2>
        <RSVPForm config={data.rsvp} className={styles.form} onEntry={add} onEdit={() => setNotice("")} onSuccess={() => setNotice("Terima kasih. Konfirmasi dan ucapan Anda telah diterima.")}>{count => <>
          <label>Nama tamu<input autoComplete="name" name="name" required maxLength={data.rsvp.maxName}/></label>
          <label>Kehadiran<select name="attendance">{data.rsvp.attendanceOptions.map(option => <option key={option}>{option}</option>)}</select></label>
                {count}
          <label>Ucapan dan doa<textarea rows={3} name="message" required maxLength={data.rsvp.maxMessage}/></label>
          <button>Kirim konfirmasi</button><p role="status">{notice}</p><small>Demo · Ucapan tersimpan sampai halaman dimuat ulang.</small>
        </>}</RSVPForm></section>}
      <WeddingGift data={data}/>
      {v.guestbook && <section id="ucapan" className={styles.paper}><p className={styles.kicker}>Buku tamu</p><h2>Ucapan dan doa</h2>
        <Guestbook entries={entries}>{wish => <article key={wish.id} className={styles.wish}><small>{wish.attendance}{wish.guestCount && ` · ${wish.guestCount} tamu`}</small><h3>{wish.name}</h3><p>{wish.message}</p></article>}</Guestbook>
      </section>}
      {(v.closing || v.branding) && <InvitationFooter className={styles.dark}><Seal/>{v.closing && <><p className={styles.script}>Matur nuwun</p><h2>{data.metadata.subject}</h2><p>{data.closing}</p></>}
        {v.branding && <p className={styles.brand}>ULEMAJA · {brandTagline}</p>}
      </InvitationFooter>}
      {v.music && <MusicPlayer music={data.music}/>}
    </>}
  </main>;
}
