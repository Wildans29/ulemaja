import { useState, useTransition } from "react";
import { WeddingGift } from "../../shared/WeddingGift";
import { BankCard } from "../../shared/BankCard";
import { CopyButton } from "../../shared/CopyButton";
import { mailingLabel } from "../../shared/gift";
import { RSVPForm, Guestbook, useGuestbook } from "../../shared/Responses";
import { acceptsGuests } from "../../shared/rsvp";
import { Divider, type Props } from "./Forest";
import s from "./enchanted.module.css";

export function Gifts({ data }: Props) {
  return (
    <WeddingGift className={s.gifts} data={data}>
      {(gift, methods) => (
        <>
          <h2 id="gift-heading">{gift.title || "Wedding Gift"}</h2>
          <Divider />
          {gift.description && <p>{gift.description}</p>}
          {gift.demo && <small>Data demo — jangan melakukan transfer atau pengiriman.</small>}
          {methods.accounts.length > 0 && (
            <>
              <h3>Transfer Bank</h3>
              <div className={s.pair}>
                {methods.accounts.map((a) => (
                  <BankCard key={a.id} account={a} />
                ))}
              </div>
            </>
          )}
          {methods.addresses.length > 0 && (
            <>
              <h3>Hadiah Fisik</h3>
              <div className={s.pair}>
                {methods.addresses.map((a, i) => (
                  <article className={s.address} key={a.id ?? i}>
                    <small>{a.label || "Penerima"}</small>
                    <address>{mailingLabel(a)}</address>
                    <CopyButton
                      text={mailingLabel(a)}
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
export function Letters({ data }: Props) {
  const { entries, add } = useGuestbook(data);
  const [state, setState] = useState<"invalid" | "sent" | "editing">("editing");
  const [pending, start] = useTransition();
  const { visible: v, rsvp } = data;
  return (
    <>
      {v.rsvp && (
        <section className={s.reply} id="rsvp">
          <p className={s.kicker}>Kindly reply</p>
          <h2>RSVP</h2>
          <p>Berkenankah Anda hadir di hari bahagia kami?</p>
          <RSVPForm
            className={s.stationery}
            config={rsvp}
            onEntry={(wish) => start(() => add(wish))}
            onSuccess={() => setState("sent")}
            onEdit={() => setState("editing")}
            onInvalidEntry={() => setState("invalid")}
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
                    {rsvp.attendanceOptions.map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                </label>
                {count}
                <label>
                  Ucapan dan doa
                  <textarea
                    required
                    name="message"
                    rows={4}
                    maxLength={rsvp.maxMessage}
                    placeholder="Tulis pesan untuk kami…"
                  />
                </label>
                <button type="submit" className={s.pill} disabled={pending || state === "sent"}>
                  {pending ? "Mengirim…" : "Kirim Konfirmasi"}
                </button>
                <p role="status">
                  {pending
                    ? "Mengirim…"
                    : state === "sent"
                      ? "Terima kasih, konfirmasi Anda diterima."
                      : state === "invalid"
                        ? "Periksa kembali nama, kehadiran, jumlah tamu dan pesan."
                        : ""}
                </p>
                <small>Mode demo · Data hanya tersedia sampai halaman dimuat ulang.</small>
              </>
            )}
          </RSVPForm>
        </section>
      )}
      {v.guestbook && (
        <section className={s.wishes} id="ucapan">
          <h2>Wedding Wishes</h2>
          <Divider />
          <div aria-live="polite">
            <Guestbook entries={entries}>
              {(wish) => (
                <article key={wish.id}>
                  <h3>{wish.name}</h3>
                  <small>
                    {wish.attendance}
                    {acceptsGuests(wish.attendance) && wish.guestCount ? ` · ${wish.guestCount} tamu` : ""}
                  </small>
                  <p>{wish.message}</p>
                </article>
              )}
            </Guestbook>
          </div>
        </section>
      )}
    </>
  );
}
