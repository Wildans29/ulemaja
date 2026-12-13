import { useState } from "react";
import { Guestbook, RSVPForm, useGuestbook } from "../../shared/Responses";
import { acceptsGuests } from "../../shared/rsvp";
import { mailingLabel } from "../../shared/gift";
import { WeddingGift } from "../../shared/WeddingGift";
import { BankCard } from "../../shared/BankCard";
import { CopyButton } from "../../shared/CopyButton";
import type { InvitationData } from "../../types";
import { Divider, Gunungan } from "./Scenery";
import s from "./heritage.module.css";

export function GuestLetter({ data }: { data: InvitationData }) {
  const { entries, add } = useGuestbook(data);
  const [result, setResult] = useState<"sent" | "invalid" | null>(null);
  const { visible: v, rsvp } = data;
  if (!v.rsvp && !v.guestbook) return null;
  return (
    <div className={s.responses}>
      {v.rsvp && (
        <section id="rsvp">
          <Gunungan />
          <h2>Konfirmasi Kehadiran</h2>
          <p>Mohon kabari kami tentang kehadiran Anda dan titipkan sepenggal doa untuk perjalanan kami.</p>
          <RSVPForm
            config={rsvp}
            onEntry={add}
            onSuccess={() => setResult("sent")}
            onEdit={() => setResult(null)}
            onInvalidEntry={() => setResult("invalid")}
            className={`${s.form} ${s.letter}`}
          >
            {(count) => (
              <>
                <label>
                  Nama lengkap
                  <input
                    name="name"
                    autoComplete="name"
                    required
                    maxLength={rsvp.maxName}
                    placeholder="Nama Anda"
                  />
                </label>
                <label>
                  Konfirmasi kehadiran
                  <select name="attendance">
                    {rsvp.attendanceOptions.map((option) => (
                      <option key={option}>{option}</option>
                    ))}
                  </select>
                </label>
                {count}
                <label>
                  Ucapan dan doa
                  <textarea
                    name="message"
                    required
                    maxLength={rsvp.maxMessage}
                    rows={4}
                    placeholder="Tuliskan doa dan harapan Anda…"
                  />
                </label>
                <button type="submit" disabled={result === "sent"}>
                  Kirim Konfirmasi
                </button>
                <p role="status">
                  {result === "sent"
                    ? "Matur nuwun. Konfirmasi dan ucapan Anda telah diterima."
                    : result === "invalid"
                      ? "Periksa nama, pilihan kehadiran, jumlah tamu, dan ucapan Anda."
                      : ""}
                </p>
                <p>Mode demo · Konfirmasi dan ucapan tersimpan sampai halaman dimuat ulang.</p>
              </>
            )}
          </RSVPForm>
        </section>
      )}
      {v.guestbook && (
        <section id="ucapan" className={s.notes}>
          <Divider />
          <h2>Ucapan dan Doa</h2>
          <div role="region" aria-label="Ucapan tamu" aria-live="polite">
            <Guestbook entries={entries}>
              {(wish) => (
                <article key={wish.id}>
                  <span aria-hidden="true">{Array.from(wish.name.trim())[0]?.toUpperCase()}</span>
                  <div>
                    <h3>{wish.name}</h3>
                    <small>
                      {wish.attendance}
                      {acceptsGuests(wish.attendance) && wish.guestCount ? ` · ${wish.guestCount} tamu` : ""}
                    </small>
                  </div>
                  <p>{wish.message}</p>
                </article>
              )}
            </Guestbook>
          </div>
        </section>
      )}
    </div>
  );
}

export function GiftLetter({ data }: { data: InvitationData }) {
  return (
    <WeddingGift data={data} className={s.gift}>
      {(gift, methods) => (
        <>
          <h2 id="gift-heading">{gift.title ?? "Tanda Kasih"}</h2>
          <Divider />
          <p>
            {gift.description ??
              "Doa restu Anda adalah hadiah terindah bagi kami. Apabila berkenan, Anda juga dapat mengirimkan tanda kasih melalui pilihan berikut."}
          </p>
          {gift.demo && <p className={s.warning}>Data contoh — Jangan melakukan transfer atau pengiriman.</p>}
          {!!methods.accounts.length && (
            <>
              <h3>Transfer Bank</h3>
              <div className={s.pair}>
                {methods.accounts.map((account) => (
                  <BankCard key={account.id} account={account} />
                ))}
              </div>
            </>
          )}
          {!!methods.addresses.length && (
            <>
              <h3>Hadiah Fisik</h3>
              <div className={s.pair}>
                {methods.addresses.map((address, i) => (
                  <article className={s.address} key={address.id ?? i}>
                    <small>{address.label ?? "Penerima"}</small>
                    <h4>{address.recipientName}</h4>
                    <address>{mailingLabel(address).split("\n").slice(1).join("\n")}</address>
                    {address.phone && (
                      <CopyButton
                        text={address.phone}
                        label="Salin Telepon"
                        success="Telepon berhasil disalin"
                      />
                    )}
                    <CopyButton
                      text={mailingLabel(address)}
                      label="Salin Alamat"
                      success="Alamat berhasil disalin"
                    />
                  </article>
                ))}
              </div>
            </>
          )}
        </>
      )}
    </WeddingGift>
  );
}
