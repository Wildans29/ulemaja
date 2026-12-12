"use client";

import { useRef, useState } from "react";
import { acceptsGuests } from "../../shared/rsvp";
import type { InvitationData } from "../../types";
import { RSVPForm, Guestbook, useGuestbook } from "../../shared/Responses";

import s from "./responses.module.css";

export function Responses({ data }: { data: InvitationData }) {
  const { entries, add } = useGuestbook(data);
  const [notice, setNotice] = useState("");
  const notes = useRef<HTMLDivElement>(null);
  const success = "Terima kasih. Konfirmasi Anda telah diterima.";

  const { visible: v } = data;

  if (!v.rsvp && !v.guestbook) return null;

  return (
    <section id="rsvp" className={s.section}>
      {/* EDITORIAL HEADER */}

      <header className={s.header}>
        <span>06 / THE GUESTBOOK</span>
        <span>{data.metadata.subject}</span>
      </header>

      <div className={s.layout}>
        <div className={s.intro}>
          <p className={s.eyebrow}>A LITTLE NOTE FROM YOU</p>

          <h2>
            Words
            <em>of love.</em>
          </h2>

          <p className={s.description}>
            Kehadiran dan doa Anda adalah bagian terindah dari perayaan kami. Tinggalkan sebuah pesan yang
            akan selalu kami kenang.
          </p>
        </div>

        {/* RSVP FORM */}

        {v.rsvp && (
          <div className={s.formCard}>
            <div className={s.formHeader}>
              <p className={s.eyebrow}>PERSONAL RESPONSE</p>

              <h3>Kindly respond.</h3>

              <p>Mohon konfirmasi kehadiran Anda pada hari istimewa kami.</p>
            </div>

            <RSVPForm
              config={data.rsvp}
              onEntry={add}
              onSuccess={() => {
                setNotice(success);
                notes.current?.scrollTo({ top: 0, behavior: "instant" });
              }}
              onEdit={() => setNotice("")}
              onInvalidEntry={() => setNotice("Nama dan ucapan perlu diisi dengan teks.")}
              className={s.form}
            >
              {(count) => (
                <>
                  <label>
                    Nama lengkap
                    <input
                      required
                      name="name"
                      maxLength={data.rsvp.maxName}
                      autoComplete="name"
                      placeholder="Nama Anda"
                    />
                  </label>

                  <label>
                    Konfirmasi kehadiran
                    <select name="attendance">
                      {data.rsvp.attendanceOptions.map((option) => (
                        <option key={option}>{option}</option>
                      ))}
                    </select>
                  </label>

                  {count}

                  <label>
                    Ucapan & doa
                    <textarea
                      name="message"
                      required
                      rows={4}
                      maxLength={data.rsvp.maxMessage}
                      placeholder="Tuliskan pesan istimewa..."
                    />
                  </label>

                  <button type="submit" disabled={notice === success} className={s.submit}>
                    Kirim Konfirmasi & Ucapan
                    <span aria-hidden="true">↗</span>
                  </button>

                  <p className={s.notice} role="status">
                    {notice}
                  </p>
                </>
              )}
            </RSVPForm>

            <p className={s.demoNote}>
              Mode demo — konfirmasi dan ucapan tersimpan sementara selama halaman ini terbuka.
            </p>
          </div>
        )}
        {/* GUESTBOOK */}

        {v.guestbook && (
          <div>
            <div className={s.entriesHeader}>
              <span>THE GUEST NOTES</span>
              <span>{String(entries.length).padStart(2, "0")}</span>
            </div>

            <div ref={notes} className={s.entries} role="region" aria-label="Ucapan tamu" aria-live="polite">
              {entries.length === 0 ? (
                <div className={s.empty}>
                  <span className={s.quoteMark} aria-hidden="true">
                    “
                  </span>

                  <p>
                    Setiap doa adalah sebuah hadiah. Jadilah yang pertama menuliskan harapan indah untuk kami.
                  </p>

                  <small>A PAGE WAITING TO BE WRITTEN.</small>
                </div>
              ) : (
                <Guestbook entries={entries}>
                  {(entry) => (
                    <article key={entry.id} className={s.entry}>
                      <div className={s.entryTop}>
                        <span aria-hidden="true" className={s.avatar}>
                          {Array.from(entry.name.trim())[0]?.toUpperCase()}
                        </span>

                        <div>
                          <h3>{entry.name}</h3>

                          <small>
                            {entry.attendance}
                            {acceptsGuests(entry.attendance) && entry.guestCount
                              ? ` · ${entry.guestCount} tamu`
                              : ""}
                          </small>
                        </div>
                      </div>

                      <p>{entry.message}</p>
                    </article>
                  )}
                </Guestbook>
              )}
            </div>
          </div>
        )}
      </div>

      {/* EDITORIAL FOOTNOTE */}

      <footer className={s.footer}>
        <span>WITH LOVE, ALWAYS.</span>

        <span>{data.metadata.subject}</span>
      </footer>
    </section>
  );
}
