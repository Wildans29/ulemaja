import { dateLabel } from "../../types";
import { Countdown } from "../../shared/Countdown";
import { EventDetails, VenueMap, GoogleMaps } from "../../shared/EventDetails";
import { SaveTheDate, LiveStreaming, DressCode, ShareInvitation } from "../../shared/GuestExperience";
import { Gallery } from "../../shared/Gallery";
import { Butterflies, Divider, Photo, type Props } from "./Forest";
import s from "./enchanted.module.css";

export function People({ data }: Props) {
  return (
    <>
      {data.visible.quote && data.quote && (
        <section className={`${s.quote} reveal-on-scroll`}>
          <div className={s.crescent} aria-hidden="true" />
          <p className={s.kicker}>Salam bahagia</p>
          <blockquote>“{data.quote}”</blockquote>
          <Divider />
          <p>{data.metadata.story}</p>
        </section>
      )}
      {data.visible.couple && data.people.length > 0 && (
        <section id="mempelai" className={s.couple}>
          <p className={s.kicker}>The happy couple</p>
          <h2>Sang Mempelai</h2>
          {data.people.map((p, i) => {
            const instagram = p.instagram?.trim().replace(/^@/, "");
            const parents = [p.parents?.father, p.parents?.mother].filter(Boolean);
            return (
              <article key={i} className="reveal-on-scroll">
                {i > 0 && (
                  <span className={s.amp} aria-hidden="true">
                    &amp;
                  </span>
                )}
                {p.portrait && (
                  <figure className={s.arch}>
                    <Photo art={p.portrait} />
                  </figure>
                )}
                <p className={s.kicker}>{p.role}</p>
                <h3>{p.name || p.shortName}</h3>
                {parents.length > 0 && (
                  <p>
                    {p.childLabel || "Anak"} dari
                    <br />
                    {parents.join(" & ")}
                  </p>
                )}
                {instagram && /^[\w.]{1,30}$/.test(instagram) && (
                  <a href={`https://www.instagram.com/${instagram}/`} target="_blank" rel="noreferrer">
                    @{instagram} ↗
                  </a>
                )}
              </article>
            );
          })}
        </section>
      )}
    </>
  );
}

export function Clock({ data }: Props) {
  return (
    <section className={`${s.clock} reveal-on-scroll`}>
      <p className={s.kicker}>Counting the days</p>
      <h2>Save the Date</h2>
      <p>{dateLabel(data)}</p>
      <Divider />
      <Countdown date={data.eventDate} end={data.eventEnd} timeZone={data.timeZone}>
        {({ days, hours, minutes, seconds }) => (
          <div role="timer" className={s.timer}>
            {[days, hours, minutes, seconds].map((value, i) => (
              <span key={i}>
                <b key={value}>{String(value).padStart(2, "0")}</b>
                {["Hari", "Jam", "Menit", "Detik"][i]}
              </span>
            ))}
          </div>
        )}
      </Countdown>
      <SaveTheDate data={data} compact />
    </section>
  );
}

export function Events({ data }: Props) {
  const v = data.visible;
  const sharedVenue = !v.events || !data.schedules.length || data.schedules.some((e) => !e.venue);
  return (
    <section id="acara" className={s.events}>
      <div className={s.stationery}>
        <p className={s.kicker}>The celebration</p>
        <h2>Hari Bahagia</h2>
        <Divider />
        {v.events && (
          <EventDetails schedules={data.schedules}>
            {(event, i) => (
              <article className="reveal-on-scroll" key={i}>
                <span className={s.numeral}>{String(i + 1).padStart(2, "0")}</span>
                <h3>{event.title}</h3>
                <p>{dateLabel({ ...data, eventDate: event.start || data.eventDate })}</p>
                <strong>{event.time}</strong>
                {event.caption && <p>{event.caption}</p>}
                {event.venue && (
                  <>
                    <p>
                      <strong>{event.venue.name}</strong>
                      <br />
                      {event.venue.address}
                    </p>
                    {v.maps && (
                      <GoogleMaps venue={event.venue} className={s.pill}>
                        Petunjuk arah ↗
                      </GoogleMaps>
                    )}
                  </>
                )}
              </article>
            )}
          </EventDetails>
        )}
        {sharedVenue && (
          <>
            <Divider />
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
  return (
    <section id="panduan" className={s.guide}>
      <h2>Panduan Tamu</h2>
      {!data.visible.countdown && <SaveTheDate data={data} label="Simpan tanggal" />}
      <LiveStreaming data={data} />
      <DressCode data={data} label="Busana" />
      <ShareInvitation data={data} />
    </section>
  );
}
function StoryArt({ index }: { index: number }) {
  return (
    <div aria-hidden="true" className={s.storyArt}>
      {index % 4 === 0 ? (
        <svg viewBox="0 0 120 100">
          <path d="M4 84Q50 60 117 85M9 56L17 42L13 43L20 29L16 30L25 9L34 30L30 29L37 43L33 42L41 56H25V76M88 57L98 43L94 44L104 24L114 44L110 43L119 57H104V81M44 74V53Q48 41 54 51L62 59L70 50Q75 45 79 54L86 76H62L71 53M49 58V74M57 55V74M18 90H93M30 95H72" />
          <circle cx="49" cy="42" r="5" />
          <circle cx="74" cy="42" r="5" />
        </svg>
      ) : index % 4 === 1 ? (
        <div className={s.flower} />
      ) : index % 4 === 2 ? (
        <svg viewBox="0 0 120 100">
          <circle cx="45" cy="54" r="29" />
          <circle cx="45" cy="54" r="24" />
          <circle cx="74" cy="54" r="29" />
          <circle cx="74" cy="54" r="24" />
          <path d="M74 26L60 12L66 5H82L88 12ZM61 12H88M74 26L68 12L73 5L80 12Z" />
        </svg>
      ) : (
        <svg viewBox="0 0 120 100">
          <path d="M14 87h92M25 84V44a35 35 0 0 1 70 0v40M31 84V44a29 29 0 0 1 58 0v40M43 82l8-24 9 6 9-6 9 24ZM43 17q-12-11-12-1 0 6 12 1Zm28-4q10-12 13-4 1 6-13 4Z" />
          <circle cx="52" cy="51" r="5"/><circle cx="68" cy="51" r="5"/>
        </svg>
      )}
    </div>
  );
}
export function Story({ data }: Props) {
  const story = data.loveStory;
  if (!story?.enabled || !story.milestones.length) return null;
  const chapters = [...story.milestones].sort((a, b) => a.date.localeCompare(b.date));
  const route = "M50 0 " + chapters.map((_, i) =>
    `q${i % 2 ? -38 : 38} 50 0 100`).join(" ");
  return (
    <section id="kisah" className={s.story}>
      <p className={s.kicker}>Once upon a time</p>
      <h2>{story.title}</h2>
      <Divider />
      <div className={s.journey}>
        <svg className={s.trail} aria-hidden="true" viewBox={`0 0 100 ${chapters.length*100}`} preserveAspectRatio="none">
          <path d={route} pathLength="1" vectorEffect="non-scaling-stroke"/>
        </svg>
        <ol>
        {chapters.map((m, i) => (
          <li key={i} className="reveal-on-scroll">
            {i === 0 && <Butterflies />}
            {m.image ? (
              <figure>
                <Photo art={m.image} />
              </figure>
            ) : (
              <StoryArt index={i} />
            )}
            <div>
              <time dateTime={m.date}>
                {Number.isFinite(Date.parse(m.date))
                  ? new Date(m.date).toLocaleDateString("id-ID", { dateStyle: "long", timeZone: "UTC" })
                  : m.date}
              </time>
              <h3>{m.title}</h3>
              <p>{m.description}</p>
            </div>
          </li>
        ))}
        </ol>
      </div>
    </section>
  );
}
export function Album({ data }: Props) {
  return (
    <Gallery images={data.gallery} fullscreen>
      {({ open }) => (
        <section id="galeri" className={s.gallery}>
          <p className={s.kicker}>Captured in time</p>
          <h2>{data.galleryTitle}</h2>
          <Divider />
          <div className={s.grid}>
            {data.gallery.map((photo, i) => (
              <button
                key={i}
                className="reveal-on-scroll"
                type="button"
                aria-label={`Buka foto ${i + 1}: ${photo.title}`}
                onClick={(e) => open(i, e.currentTarget)}
              >
                <Photo art={photo} />
              </button>
            ))}
          </div>
        </section>
      )}
    </Gallery>
  );
}
