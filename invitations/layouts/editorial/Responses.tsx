"use client";
import { useState } from "react";
import type { InvitationData } from "../../types";
import { RSVPForm, Guestbook, useGuestbook } from "../../shared/Responses";
import styles from "./styles.module.css";

export function Responses({ data }: { data: InvitationData }) {
  const { entries, add } = useGuestbook(data);
  const [notice, setNotice] = useState("");
  return <section id="rsvp" className={styles.responses}>
    <div>
      <p className={styles.label}>04 / Buku tamu</p>
      <h2>Titipkan<br/><em>ucapan.</em></h2>
      <p className={styles.note}>RSVP demo tersimpan selama halaman ini terbuka.</p>
      <div aria-label="Ucapan tamu" className={styles.entries}>
        {data.visible.guestbook && <Guestbook entries={entries}>{entry => <article key={entry.id}>
          <small>{entry.attendance}{entry.guestCount && ` · ${entry.guestCount} tamu`}</small><h3>{entry.name}</h3><p>{entry.message}</p>
        </article>}</Guestbook>}
      </div>
    </div>
    {data.visible.rsvp && <RSVPForm config={data.rsvp} onEntry={add} onSuccess={() => setNotice("Terima kasih. Konfirmasi Anda telah diterima.")} onEdit={() => setNotice("")} onInvalidEntry={() => setNotice("Nama dan ucapan perlu diisi dengan teks.")} className={styles.form}>{count => <>
      <label>Nama tamu<input required name="name" maxLength={data.rsvp.maxName} autoComplete="name" placeholder="Nama Anda" /></label>
      <label>Kehadiran<select name="attendance">{data.rsvp.attendanceOptions.map(option => <option key={option}>{option}</option>)}</select></label>
                {count}
      <label>Ucapan<textarea name="message" required rows={3} maxLength={data.rsvp.maxMessage} placeholder="Tulis beberapa kata…" /></label>
      <button className={styles.action}>Kirim konfirmasi <span aria-hidden="true">↗</span></button>
      <p role="status">{notice}</p>
    </>}</RSVPForm>}
  </section>;
}
