"use client";
import Image from "next/image";
import { useRef, useState, type CSSProperties } from "react";
import { dateLabel, type InvitationData } from "../../types";
import { InvitationCover } from "../../shared/InvitationCover";
import { InvitationNavigation, useInvitationNavigation } from "../../shared/InvitationNavigation";
import { MusicPlayer } from "../../shared/MusicPlayer";
import { BotanicalOrnament, BotanicalHeading, BotanicalCountdown, BotanicalDivider } from "./Botanical";
import { PhotoGrid } from "./PhotoGrid";
import { ScrollReveal } from "../../shared/ScrollReveal";
import { EventDetails, GoogleMaps } from "../../shared/EventDetails";
import { Guestbook, RSVPForm, useGuestbook } from "../../shared/Responses";
import { InvitationFooter, brandTagline } from "../../shared/InvitationFooter";
import Sprig from "./Sprig";
import { WeddingGift } from "../../shared/WeddingGift";
import { giftMethods } from "../../shared/gift";
import "./eternal.css";

export default function Template({ data }: { data: InvitationData }) {
  const v = data.visible;
  const [didOpen, setOpened] = useState(false);
  const opened = didOpen || !v.cover;
  const root = useRef<HTMLElement>(null);
  const { activeSection, mobileMenu, menuButton, setMobileMenu, closeMenu } = useInvitationNavigation(opened, root);
  const { entries, add } = useGuestbook(data);
  const [rsvpSubmitted, setRsvpSubmitted] = useState(false);
  const navigation = [
    { id: "couple", label: "Couple", show: v.couple },
    { id: "event", label: "Event", show: v.events || v.maps },
    { id: "gallery", label: "Gallery", show: v.gallery && data.gallery.length > 0 },
    { id: "rsvp", label: "RSVP", show: v.rsvp },
    { id: "hadiah", label: "Hadiah", show: giftMethods(data) },
    { id: "wishes", label: "Wishes", show: v.guestbook },
  ].filter(item => item.show);
  const [first, second] = data.people;
  const initial = (name?: string) => name?.charAt(0) ?? "";
  const initials = `${initial(first?.shortName)} & ${initial(second?.shortName)}`;
  const theme = { "--eternal-ivory": data.theme.paper, "--eternal-forest": data.theme.ink, "--eternal-gold": data.theme.accent, "--font-serif": data.theme.displayFont } as CSSProperties;
  return (
    <main ref={root} tabIndex={-1} style={theme} id="top" className="eternal min-h-screen w-full overflow-clip bg-[#F8F5EC] text-[#263B32]">
      {/* ======================================
          01. COVER OPENING
      ====================================== */}

      {!opened && (
        <InvitationCover onOpen={() => setOpened(true)} className="eternal-cover fixed inset-0 z-[100] flex min-h-[100svh] items-center justify-center overflow-y-auto bg-[#1C3028] px-5 py-8 text-[#F8F5EC]">
          <BotanicalOrnament variant="light" className="botanical-ornament--top-right" />
          <BotanicalOrnament variant="gold" className="botanical-ornament--bottom-left" />
          <div className="pointer-events-none fixed inset-3 border border-[#C6AD7C]/50 md:inset-6" />
          <div className="pointer-events-none fixed inset-5 border border-[#C6AD7C]/20 md:inset-10" />

          <div className="relative z-10 my-auto w-full max-w-md py-6 text-center">
            <div className="mb-7 text-4xl text-[#C6AD7C]"><Sprig /></div>

            <p className="text-[9px] tracking-[5px] text-[#D3BC91]">THE ETERNAL · COLLECTION Nº 01</p>

            <p className="mt-9 text-[10px] tracking-[4px]">THE WEDDING OF</p>

            <h1 className="mt-6 font-serif text-5xl leading-tight sm:text-6xl">
              {first?.shortName}
              <span className="my-2 block text-3xl italic text-[#C6AD7C]">&</span>
              {second?.shortName}
            </h1>

            <BotanicalDivider />

            <p className="text-[9px] tracking-[3px] text-[#E5DDCD]">{dateLabel(data).toUpperCase()}</p>

            <div className="mt-8">
              <p className="text-[9px] tracking-[3px] text-[#D8D0BF]">KEPADA YTH.</p>
              <p className="mt-3 font-serif text-xl">{data.guest.name}</p>
            </div>

            <button
              type="button"
              data-open-invitation
              className="mt-10 inline-flex min-h-[52px] items-center gap-4 border border-[#C6AD7C] px-10 py-4 text-[9px] tracking-[3px] transition duration-300 hover:bg-[#C6AD7C] hover:text-[#263B32]"
            >
              BUKA UNDANGAN
              <span>→</span>
            </button>

            {v.branding && <p className="mt-9 text-[8px] tracking-[3px] text-[#C6AD7C]">POWERED BY ULEMAJA</p>}
          </div>
        </InvitationCover>
      )}

      {/* ======================================
          02. NAVIGATION
      ====================================== */}

      {opened && (
        <>
          <ScrollReveal root={root} />
          {v.navigation && <InvitationNavigation onKeyDown={(event) => {
            if (mobileMenu && event.key === "Escape") {
              closeMenu();
              menuButton.current?.focus();
            }
          }} className="sticky top-0 z-40 border-b border-[#DCCFB7]/70 bg-[#F8F5EC]/90 backdrop-blur-xl">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-10">
              <a href="#top" onClick={closeMenu} className="font-serif text-xl tracking-[3px]">
                {initial(first?.shortName)} <span className="text-[#B99A69]">&</span> {initial(second?.shortName)}<span className="mt-1 block text-[7px] tracking-[3px] text-[#92846B]">THE WEDDING</span>
              </a>

              <div className="hidden items-center gap-7 text-[9px] tracking-[2px] text-[#77776D] md:flex">
                {navigation.map((item) => (
                  <a key={item.id} href={`#${item.id}`} aria-current={activeSection === item.id ? "location" : undefined} className="transition hover:text-[#B99A69]">
                    {item.label.toUpperCase()}
                  </a>
                ))}
              </div>

              <div className="flex items-center gap-3">
                {v.rsvp && <a href="#rsvp" className="hidden border border-[#B99A69] px-4 py-3 text-[9px] tracking-[2px] transition hover:bg-[#263B32] hover:text-white sm:block">
                  RSVP ↗
                </a>}

                <button
                  type="button"
                  ref={menuButton}
                   onClick={() => setMobileMenu(!mobileMenu)}
                  aria-label={mobileMenu ? "Tutup menu" : "Buka menu"}
                  aria-expanded={mobileMenu}
                  className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 border border-[#DCCFB7] md:hidden"
                >
                  <span className={`h-px w-5 bg-[#263B32] transition ${mobileMenu ? "translate-y-[4px] rotate-45" : ""}`} />
                  <span className={`h-px w-5 bg-[#263B32] transition ${mobileMenu ? "-translate-y-[3px] -rotate-45" : ""}`} />
                </button>
              </div>
            </div>

            {mobileMenu && (
              <div className="absolute left-0 right-0 top-full border-b border-[#DCCFB7] max-h-[75svh] overflow-y-auto bg-[#F8F5EC] px-6 py-5 shadow-lg md:hidden">
                <div className="mx-auto flex max-w-6xl flex-col">
                  {navigation.map((item) => (
                    <a key={item.id} href={`#${item.id}`} aria-current={activeSection === item.id ? "location" : undefined} onClick={closeMenu} className="border-b border-[#E8E0D1] py-4 text-[10px] tracking-[3px] transition hover:text-[#B99A69]">
                      {item.label.toUpperCase()} →
                    </a>
                  ))}

                  {v.rsvp && <a href="#rsvp" onClick={closeMenu} className="mt-5 bg-[#263B32] py-4 text-center text-[10px] tracking-[3px] text-white">
                    KONFIRMASI KEHADIRAN
                  </a>}
                </div>
              </div>
            )}
          </InvitationNavigation>}
          {v.music && <MusicPlayer music={data.music} />}
          {v.hero && (
          <section className="luxury-paper botanical-decoration paper-grain relative px-5 py-24 md:px-10 md:py-32">
            <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-16 md:grid-cols-2 md:gap-20">
              <div className="text-center md:text-left">
                <p className="botanical-eyebrow">THE BEGINNING OF FOREVER</p>

                <p className="mt-10 font-serif text-lg italic text-[#A58A60]">{data.metadata.intro}</p>

                <h1 className="mt-6 font-serif text-6xl leading-[1.05] tracking-[-2px] md:text-7xl lg:text-[82px]">
                  {first?.shortName}
                  <span className="block pl-3 text-4xl italic font-normal text-[#B99A69] md:text-5xl">&</span>
                  {second?.shortName}
                </h1>

                <p className="mx-auto mt-8 max-w-sm text-sm leading-8 text-[#827D70] md:mx-0">{data.metadata.story}</p>

                <BotanicalDivider />

                <div className="flex flex-wrap items-center justify-center gap-9 md:justify-start">
                  <div>
                    <p className="botanical-eyebrow">WEDDING DATE</p>
                    <p className="mt-2 font-serif text-xl">{dateLabel(data, true).replaceAll("/", " . ")}</p>
                  </div>

                  <div className="hidden h-10 w-px bg-[#D9C9A8] md:block" />

                  <div>
                    <p className="botanical-eyebrow">LOCATION</p>
                    <p className="mt-2 font-serif text-xl">{data.venue.city}</p>
                  </div>
                </div>

                {v.couple && <a href="#couple" className="mt-12 inline-flex items-center gap-4 border-b border-[#B99A69] pb-3 text-[10px] tracking-[3px] transition hover:gap-6">
                  DISCOVER OUR STORY ↓
                </a>}
              </div>

              <div className="flex justify-center">
                <div className="relative w-full max-w-[420px]">
                  <div className="absolute -right-3 -top-3 h-full w-full border border-[#B99A69]/50 md:-right-5 md:-top-5" />

                  <div className="eternal-hero-print relative aspect-[4/5] overflow-hidden">
                    <Image fill sizes="(min-width: 768px) 40vw, 90vw" src={data.cover.src} alt={data.cover.alt} className="object-cover" />
                  </div>

                  <p className="mt-7 text-center text-[8px] tracking-[3px] text-[#93866D]">THE ETERNAL BOTANICAL COLLECTION</p>
                </div>
              </div>
            </div>
          </section>
          )}
          {v.quote && (
          <section className="reveal-on-scroll luxury-dark botanical-decoration relative px-6 py-24 text-center text-[#F8F5EC]">
            <p className="botanical-eyebrow !text-[#D1B987]">A LITTLE NOTE FROM US</p>

            <div className="mx-auto mt-8 text-5xl text-[#C6AD7C]"><Sprig /></div>

            <h2 className="mx-auto mt-8 max-w-2xl font-serif text-3xl italic leading-relaxed md:text-5xl">“{data.quote}”</h2>

            <BotanicalDivider />

            <p className="text-[9px] tracking-[4px] text-[#D4C8AE]">{data.metadata.subject.toUpperCase()}</p>
          </section>
          )}
          {v.couple && (
          <section id="couple" data-showcase="content" className="reveal-on-scroll luxury-paper botanical-decoration scroll-mt-20 px-6 py-28 md:py-36">
            <div className="relative z-10 mx-auto max-w-6xl">
              <BotanicalHeading eyebrow="TWO HEARTS, ONE DESTINY" title="The People Behind The Story" subtitle="Dua hati yang dipertemukan oleh takdir, dua perjalanan yang kini menjadi satu cerita." />

              <div className="mx-auto mt-16 max-w-4xl">
                <div className="botanical-photo-frame mx-auto">
                  {data.coupleImage && <div className="relative flex aspect-[16/9] items-center justify-center overflow-hidden bg-[#DCE2D7]">
                    <span className="font-serif text-7xl italic text-[#75866C]">{initials}</span>

                    <Image fill
                      sizes="(max-width: 900px) 95vw, 896px" src={data.coupleImage.src}
                      alt={data.coupleImage.alt}
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  </div>}
                </div>

                <p className="mt-6 text-center text-[9px] tracking-[4px] text-[#A58A60]">A BEAUTIFUL BEGINNING</p>
              </div>

              <div className="mx-auto mt-20 grid max-w-4xl gap-16 md:grid-cols-2 md:gap-20">
                {data.people.map((person, index) => (
                  <article key={person.role} className="text-center md:last:pt-16">
                    <div className="botanical-photo-frame mx-auto max-w-[290px]">
                      <div className="relative flex aspect-[3/4] items-center justify-center overflow-hidden bg-[#E8DFD0]">
                        <span className="font-serif text-8xl italic text-[#A58A60]">{initial(person.shortName)}</span>

                        {person.portrait && <Image fill
                          sizes="290px" src={person.portrait.src}
                          alt={person.portrait.alt}
                          className="absolute inset-0 h-full w-full object-cover"
                        />}
                      </div>
                    </div>

                    <p className="botanical-eyebrow mt-9">{person.role}</p>

                    <h3 className="mt-4 font-serif text-3xl text-[#263B32]">{person.name}</h3>

                    <BotanicalDivider />

                    <p className="mx-auto max-w-xs text-xs leading-8 text-[#85847A]">{person.parents && `${index === 0 ? "Putra" : "Putri"} dari ${person.parents.father} dan ${person.parents.mother}`}</p>
                  </article>
                ))}
              </div>

              <div className="mx-auto mt-24 max-w-xl text-center">
                <span className="font-serif text-5xl text-[#B99A69]"><Sprig /></span>

                <p className="mt-7 font-serif text-2xl italic leading-relaxed text-[#526052] md:text-3xl">“Every love story is beautiful, but ours is our favorite.”</p>

                <p className="mt-7 text-[9px] tracking-[4px] text-[#A58A60]">WITH LOVE, {data.metadata.subject.toUpperCase()}</p>
              </div>
            </div>
          </section>
          )}
          {v.countdown && <BotanicalCountdown data={data} />}
          {(v.events || v.maps) && (
          <section id="event" className="reveal-on-scroll luxury-champagne botanical-decoration scroll-mt-20 px-6 py-28 md:py-32">
            <div className="relative z-10 mx-auto max-w-5xl">
              <BotanicalHeading eyebrow="SAVE THE DATE" title="Wedding Celebration" subtitle="Dengan penuh kebahagiaan, kami menantikan kehadiran Anda di hari istimewa kami." />

              {v.events && <>
              <div className="mt-16 grid gap-6 md:grid-cols-2">
                <EventDetails schedules={data.schedules}>{(event) => (
                  <div key={event.title} className="botanical-card px-8 py-14 text-center">
                    <div className="mb-6 text-4xl text-[#B99A69]"><Sprig /></div>

                    <p className="botanical-eyebrow">{event.caption}</p>

                    <h3 className="mt-5 font-serif text-3xl">{event.title}</h3>

                    <BotanicalDivider />

                    <p className="font-serif text-2xl">{event.time}</p>

                    <p className="mt-4 text-xs text-[#85847A]">{dateLabel(data)}</p>
                  </div>
                )}</EventDetails>
              </div>
              </>}
              <div className="botanical-card mt-14">
                <div className="p-9 text-center">
                  <p className="botanical-eyebrow">WEDDING VENUE</p>

                  <h3 className="mt-4 font-serif text-3xl">{data.venue.name}</h3>

                  <p className="mt-3 text-xs text-[#85847A]">{data.venue.address}</p>
                </div>

                {v.maps && <>
                <div className="relative h-[300px] bg-[#E8DFD0] sm:h-[380px]">
                  <GoogleMaps venue={data.venue} embed />
                </div>

                <div className="p-7 text-center">
                  <GoogleMaps venue={data.venue} className="inline-flex items-center gap-3 bg-[#263B32] px-9 py-5 text-[9px] tracking-[3px] text-white transition hover:bg-[#1C3028]">
                    <span><Sprig /></span>
                    BUKA PETUNJUK ARAH
                    <span>↗</span>
                  </GoogleMaps>
                </div>
                </>}
              </div>
            </div>
          </section>
          )}
          {v.gallery && data.gallery.length > 0 && (
          <section id="gallery" className="reveal-on-scroll luxury-paper botanical-decoration scroll-mt-20 px-6 py-28 md:py-32">
            <div className="relative z-10 mx-auto max-w-5xl">
              <BotanicalHeading eyebrow="OUR MEMORIES" title={data.galleryTitle} subtitle="Setiap perjalanan memiliki cerita. Inilah beberapa momen yang ingin kami kenang selamanya." />

              <PhotoGrid images={data.gallery} />

              <p className="mt-12 text-center text-[8px] tracking-[3px] text-[#999386]">THE ETERNAL · OUR MEMORIES</p>
            </div>
          </section>
          )}
          {v.rsvp && (
          <section id="rsvp" className="reveal-on-scroll luxury-sage botanical-decoration scroll-mt-20 px-6 py-28 md:py-32">
            <div className="relative z-10 mx-auto max-w-xl">
              <BotanicalHeading eyebrow="WE WOULD LOVE TO SEE YOU" title="RSVP & Wishes" subtitle="Kehadiran dan doa restu Anda merupakan kebahagiaan yang sangat berarti bagi kami." />

              {rsvpSubmitted && (
                <div role="status" className="mt-10 border border-[#B99A69]/50 bg-white/80 p-7 text-center">
                  <span className="text-4xl text-[#B99A69]"><Sprig /></span>

                  <h3 className="mt-4 font-serif text-2xl">Thank You!</h3>

                  <p className="mt-3 text-xs leading-7 text-[#85847A]">{v.guestbook ? "Terima kasih. Ucapan Anda berhasil ditambahkan ke guestbook demo." : "Terima kasih atas konfirmasi Anda."}</p>

                  {v.guestbook && <a href="#wishes" className="mt-4 inline-flex min-h-11 items-center border-b border-[#B99A69] px-2 text-xs">Lihat ucapan di guestbook →</a>}
                  <button type="button" onClick={() => setRsvpSubmitted(false)} className="mx-auto mt-2 block min-h-11 text-[9px] tracking-[2px] underline underline-offset-4">
                    TUTUP PESAN
                  </button>
                </div>
              )}

              <RSVPForm config={data.rsvp} onEntry={add} onEdit={() => setRsvpSubmitted(false)} onSuccess={() => setRsvpSubmitted(true)} className="botanical-card mt-12 space-y-7 p-7 sm:p-10">
                <div>
                  <label htmlFor="guest-name" className="mb-3 block text-[9px] tracking-[3px] text-[#827D70]">
                    NAMA LENGKAP
                  </label>

                  <input
                    id="guest-name"
                    required
                    name="name" maxLength={data.rsvp.maxName}
                    placeholder="Masukkan nama Anda"
                    className="w-full border-b border-[#DCCFB7] bg-transparent px-1 py-4 text-sm outline-none transition focus:border-[#A58A60]"
                  />
                </div>

                <div>
                  <label htmlFor="guest-attendance" className="mb-3 block text-[9px] tracking-[3px] text-[#827D70]">KONFIRMASI KEHADIRAN</label>
                  <select id="guest-attendance" name="attendance" className="w-full border-b border-[#DCCFB7] bg-transparent px-1 py-4 text-sm outline-none">
                    {data.rsvp.attendanceOptions.map(option => <option key={option}>{option}</option>)}
                  </select>
                </div>

                <div>
                  <label htmlFor="guest-message" className="mb-3 block text-[9px] tracking-[3px] text-[#827D70]">
                     UCAPAN DAN DOA
                  </label>
                  <textarea
                    id="guest-message"
                    required
                    name="message"
                    maxLength={data.rsvp.maxMessage}
                    rows={4}
                    placeholder="Tuliskan doa terbaik Anda..."
                    className="w-full resize-none border-b border-[#DCCFB7] bg-transparent px-1 py-4 text-sm outline-none transition focus:border-[#A58A60]"
                  />
                </div>

                <button type="submit" className="w-full bg-[#263B32] py-5 text-[9px] tracking-[3px] text-white transition hover:bg-[#1C3028]">
                  KIRIM UCAPAN →
                </button>

                <p className="text-center text-[8px] tracking-[1px] text-[#999386]">DEMO · DATA BELUM DISIMPAN PERMANEN</p>
              </RSVPForm>
            </div>
          </section>
          )}
          <WeddingGift data={data}/>
          {v.guestbook && (
          <section id="wishes" className="reveal-on-scroll luxury-paper botanical-decoration scroll-mt-20 px-6 py-28">
            <div className="relative z-10 mx-auto max-w-3xl">
              <BotanicalHeading eyebrow="WORDS FROM THE HEART" title="Wedding Wishes" subtitle="Doa dan ucapan hangat dari orang-orang terkasih." />

              <div className="mt-14 space-y-5">
                <Guestbook entries={entries}>{wish => (
                  <article key={wish.id} className="botanical-wish wrap-anywhere relative overflow-hidden p-7 transition duration-300 hover:-translate-y-1 sm:p-9">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h3 className="font-serif text-xl text-[#263B32]">{wish.name}</h3>

                      <span className="border border-[#DCCFB7] px-3 py-2 text-[8px] tracking-[2px] text-[#8D7956]">{wish.attendance.toUpperCase()}</span>
                    </div>

                    <div className="my-5 h-px w-full bg-[#E6DDCE]" />

                    <p className="text-sm leading-8 text-[#77776D]">“{wish.message}”</p>

                    <p className="mt-6 text-xl text-[#B99A69]"><Sprig /></p>
                  </article>
                )}</Guestbook>
              </div>

              <p className="mt-12 text-center font-serif text-lg italic text-[#A58A60]">Thank you for being part of our story.</p>
            </div>
          </section>
          )}
          {(v.closing || v.branding) && (
          <InvitationFooter className="luxury-dark botanical-decoration relative overflow-hidden px-6 py-28 text-center text-[#F8F5EC]">
            <BotanicalOrnament variant="light" className="botanical-ornament--top-right" />
            <BotanicalOrnament variant="gold" className="botanical-ornament--bottom-left" />
            <div className="pointer-events-none absolute inset-5 border border-[#B99A69]/30" />
            <div className="pointer-events-none absolute inset-8 border border-[#B99A69]/15" />

            <div className="relative z-10 mx-auto max-w-xl">
              <span className="font-serif text-6xl text-[#C6AD7C]"><Sprig /></span>

              {v.closing && <>
              <p className="mt-9 text-[9px] tracking-[4px] text-[#D1B987]">THE BEGINNING OF FOREVER</p>

              <h2 className="mt-7 font-serif text-5xl italic md:text-6xl">Thank You</h2>

              <p className="mx-auto mt-7 max-w-md text-xs leading-8 text-[#D7D2C5]">{data.closing}</p>

              <h3 className="mt-12 font-serif text-3xl">
                {first?.shortName}
                <span className="mx-3 italic text-[#C6AD7C]">&</span>
                {second?.shortName}
              </h3>

              <BotanicalDivider />
              </>}
              {v.branding && <>
              <p className="text-[9px] tracking-[3px] text-[#D9C49A]">POWERED BY ULEMAJA</p>

              <p className="mt-4 font-serif text-sm italic text-[#C6AD7C]">{brandTagline}</p>

              <p className="mt-12 text-[8px] tracking-[2px] text-[#AEB5AA]">© 2026 ULEMAJA. ALL RIGHTS RESERVED.</p>
              </>}
            </div>
          </InvitationFooter>
          )}
        </>
      )}
    </main>
  );
}
