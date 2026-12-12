"use client";
import type { InvitationData } from "../../types";
import { BankCard } from "../../shared/BankCard";
import { CopyButton } from "../../shared/CopyButton";
import { giftMethods, mailingLabel } from "../../shared/gift";
import s from "./wedding-gift.module.css";

export function WeddingGift({ data }: { data: InvitationData }) {
  const methods = giftMethods(data);
  const gift = data.weddingGift;
  if (!methods || !gift) return null;
  return (
    <section id="hadiah" aria-labelledby="gift-heading" className={s.section}>
      <div className={s.chapter}>
        <span>07 / THE WEDDING GIFT</span>
        <span>{data.metadata.subject}</span>
      </div>
      <header className={s.header}>
        <h2 id="gift-heading">
          {gift.title ?? (
            <>
              A little gift.<em>A lot of love.</em>
            </>
          )}
        </h2>
        <p>
          {gift.description ??
            "Doa restu Anda merupakan hadiah terindah bagi kami. Apabila berkenan, Anda dapat memberikan tanda kasih melalui pilihan berikut."}
        </p>
        {gift.demo && <p className={s.demo}>DATA CONTOH — Jangan melakukan transfer atau pengiriman.</p>}
      </header>
      {methods.accounts.length > 0 && (
        <div className={s.group}>
          <div className={s.groupTitle}>
            <h3>Transfer Bank</h3>
            <span>01 / DIGITAL</span>
          </div>
          <div className={s.grid}>
            {methods.accounts.map((account) => (
              <BankCard key={account.id} account={account} />
            ))}
          </div>
        </div>
      )}
      {methods.addresses.length > 0 && (
        <div className={s.group}>
          <div className={s.groupTitle}>
            <h3>Hadiah Fisik</h3>
            <span>02 / DELIVERY</span>
          </div>
          <div className={s.grid}>
            {methods.addresses.map((address, index) => (
              <article className={s.addressCard} key={address.id ?? index}>
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.3"
                  aria-hidden="true"
                >
                  <path d="M3 7h18v14H3zM2 3h20v4H2zM9 11h6" />
                </svg>
                <span className={s.label}>{address.label ?? "Penerima hadiah"}</span>
                <h4>{address.recipientName}</h4>
                <address>{mailingLabel(address).split("\n").slice(1).join("\n")}</address>
                <CopyButton
                  text={mailingLabel(address)}
                  label="Salin Alamat"
                  success="Alamat berhasil disalin"
                />
              </article>
            ))}
          </div>
        </div>
      )}
      <footer className={s.footer}>Every little gesture means the world to us.</footer>
    </section>
  );
}
