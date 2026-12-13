import type { InvitationData } from "../../types";
import { dateLabel } from "../../types";
import { Countdown } from "../../shared/Countdown";
import { EventDetails, GoogleMaps, VenueMap } from "../../shared/EventDetails";
import { SaveTheDate, DressCode, LiveStreaming, ShareInvitation } from "../../shared/GuestExperience";
import { calendarEvent, guideVisible } from "../../shared/experience";
import { Gallery, GalleryImage } from "../../shared/Gallery";
import { Divider, Gunungan, Painting, Monogram } from "./Scenery";
import s from "./heritage.module.css";

type Props = { data: InvitationData };

export function Portraits({ data }: Props) {
  if (!data.people.length) return null;
  return (
    <section id="mempelai" className={s.people}>
      <p className={s.label}>Dengan restu keluarga</p>
      <h2>Sang Mempelai</h2>
      <Divider />
      <div className={s.portraits}>
        {data.people.map((person, index) => {
          const parents = [person.parents?.father?.trim(), person.parents?.mother?.trim()]
            .filter(Boolean)
            .join(" dan ");
          const handle = person.instagram?.trim().replace(/^@/, "");
          return (
            <article key={index}>
              {person.portrait && (
                <figure>
                  <Painting art={person.portrait} sizes="(max-width:420px) 67vw, 290px" />
                </figure>
              )}
              <small>{person.role}</small>
              <h3>{person.name || person.shortName}</h3>
              {parents && (
                <p>
                  {person.childLabel || "Anak"} dari
                  <br />
                  {parents}
                </p>
              )}
              {handle && /^[\w.]{1,30}$/.test(handle) && (
                <a href={`https://www.instagram.com/${handle}/`} target="_blank" rel="noreferrer">
                  @{handle} ↗
                </a>
              )}
            </article>
          );
        })}
        {data.people.length === 2 && (
          <div className={s.union}>
            <Gunungan />
            <Monogram data={data} />
          </div>
        )}
      </div>
    </section>
  );
}

export function Story({ data }: Props) {
  const story = data.loveStory;
  if (!story?.enabled || !story.milestones.length) return null;
  return (
    <section id="kisah" className={s.story}>
      <h2>{story.title}</h2>
      <Divider />
      <ol>
        {[...story.milestones]
          .sort((a, b) => a.date.localeCompare(b.date))
          .map((chapter, index) => (
            <li key={`${chapter.date}-${index}`} className="reveal-on-scroll">
              <small>Bab {String(index + 1).padStart(2, "0")}</small>
              <h3>{chapter.title}</h3>
              <time dateTime={chapter.date}>
                {Number.isFinite(Date.parse(chapter.date))
                  ? new Date(chapter.date).toLocaleDateString("id-ID", { dateStyle: "long", timeZone: "UTC" })
                  : chapter.date}
              </time>
              <p>{chapter.description}</p>
              {chapter.image && (
                <figure>
                  <Painting art={chapter.image} sizes="(max-width:760px) 80vw, 400px" />
                </figure>
              )}
            </li>
          ))}
      </ol>
    </section>
  );
}

export function Clock({ data }: Props) {
  return (
    <section className={s.countdown}>
      <Gunungan />
      <h2 className={s.label}>Menuju Hari Bahagia</h2>
      <Countdown date={data.eventDate} end={data.eventEnd} timeZone={data.timeZone}>
        {({ days, hours, minutes, seconds }) => (
          <div role="timer" className={s.timer}>
            {[days, hours, minutes, seconds].map((n, i) => (
              <div key={i}>
                <b key={n}>{String(n).padStart(2, "0")}</b>
                <span>{["Hari", "Jam", "Menit", "Detik"][i]}</span>
              </div>
            ))}
          </div>
        )}
      </Countdown>
      {calendarEvent(data) && <a href="#panduan">Simpan Tanggal ↓</a>}
    </section>
  );
}

export function Ceremony({ data }: Props) {
  const { visible: v } = data;
  return (
    <section id="acara" className={s.ceremony}>
      <div className={s.letter}>
        <p className={s.label}>{dateLabel(data)}</p>
        <h2>Rangkaian Pawiwahan</h2>
        <Divider />
        {v.events && (
          <div className={s.events}>
            <EventDetails schedules={data.schedules}>
              {(event, index) => {
                const venue = event.venue ?? data.venue;
                const calendar = {
                  ...data,
                  venue,
                  saveTheDate: {
                    enabled: !!data.saveTheDate?.enabled,
                    title: event.title,
                    description: event.caption,
                    start: event.start,
                    end: event.end,
                  },
                };
                return (
                  <article key={index}>
                    <svg
                      aria-hidden="true"
                      width="40"
                      height="40"
                      viewBox="0 0 40 40"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.4"
                    >
                      <path d="M4 34h32M9 31V18m22 13V18M3 18h34Q25 13 24 6h-8Q15 13 3 18ZM14 6h12M5 15h30" />
                      <path d="M20 32c-8-6-3-8 0-11 3 3 8 5 0 11Z" />
                    </svg>
                    <h3>{event.title}</h3>
                    {event.start && <p>{dateLabel({ ...data, eventDate: event.start })}</p>}
                    <strong>{event.time}</strong>
                    {event.caption && <p>{event.caption}</p>}
                    {event.venue && (
                      <p>
                        {venue.name}
                        <br />
                        {venue.address}
                      </p>
                    )}
                    {v.maps && event.venue && <GoogleMaps venue={venue} />}
                    {event.start && event.end && (
                      <SaveTheDate data={calendar} compact uid={`${data.templateId}-${index}`} />
                    )}
                  </article>
                );
              }}
            </EventDetails>
          </div>
        )}
        {(!v.events || !data.schedules.length || data.schedules.some((event) => !event.venue)) && (
          <>
            <h3>{data.venue.name}</h3>
            <p>{data.venue.address}</p>
            {v.maps && <VenueMap venue={data.venue} />}
          </>
        )}
      </div>
    </section>
  );
}

export function Guide({ data }: Props) {
  if (!guideVisible(data)) return null;
  return (
    <section id="panduan" className={s.guide}>
      <h2>Panduan Tamu</h2>
      <Divider />
      <SaveTheDate data={data} label="Simpan Tanggal" />
      <DressCode data={data} label="Busana" />
      <LiveStreaming data={data} />
      <ShareInvitation data={data} />
    </section>
  );
}

export function Album({ data }: Props) {
  return (
    <Gallery images={data.gallery} fullscreen>
      {({ open }) => (
        <section id="galeri" className={s.album}>
          <small>Album keluarga</small>
          <h2>{data.galleryTitle}</h2>
          <Divider />
          <div className={s.photos}>
            {data.gallery.map((image, index) => (
              <button
                className="reveal-on-scroll"
                key={`${index}-${image.src}`}
                type="button"
                aria-label={`Perbesar ${image.title}`}
                onClick={(event) => open(index, event.currentTarget)}
              >
                <GalleryImage
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes={index % 4 === 0 ? "(max-width:760px) 90vw, 550px" : "(max-width:760px) 44vw, 320px"}
                  style={{ objectPosition: image.objectPosition }}
                />
                <span>{image.title}</span>
              </button>
            ))}
          </div>
        </section>
      )}
    </Gallery>
  );
}
