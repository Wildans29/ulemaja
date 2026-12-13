"use client";
import Image from "next/image";
import type { ReactNode } from "react";
import type { BankGiftAccount, InvitationData, PhysicalGiftAddress } from "../types";
import { CopyButton } from "./CopyButton";
import { giftMethods, mailingLabel } from "./gift";
import styles from "./gift.module.css";

function BankGiftCard({ account }: { account: BankGiftAccount }) {
  return <article className={styles.card}>
    <span className={styles.chip} aria-hidden="true" />
    {account.bankLogo && <Image width={64} height={32} alt="" src={account.bankLogo}/>}
    <h3>{account.bankName}</h3><small>{account.label}</small>
    <p className={styles.number}>{account.accountNumber}</p><p>{account.accountHolder}</p>
    <CopyButton text={account.accountNumber.replace(/\s/g, "")} label="Salin Nomor Rekening" success="Nomor rekening berhasil disalin"/>
  </article>;
}

function PhysicalGiftCard({ address }: { address: PhysicalGiftAddress }) {
  const text = mailingLabel(address);
  return <article className={styles.card}>
    <h3>Alamat pengiriman</h3><address>{text}</address>
    <CopyButton text={text} label="Salin Alamat Pengiriman" success="Alamat pengiriman berhasil disalin"/>
    {address.phone && <CopyButton text={address.phone} label="Salin Nomor Telepon" success="Nomor telepon berhasil disalin"/>}
  </article>;
}

type GiftProps = {
  data: InvitationData;
  className?: string;
  children?: (
    gift: NonNullable<InvitationData["weddingGift"]>,
    methods: NonNullable<ReturnType<typeof giftMethods>>,
  ) => ReactNode;
};

export function WeddingGift({ data, className, children }: GiftProps) {
  const methods = giftMethods(data);
  if (!methods || !data.weddingGift) return null;
  if (children) {
    return <section id="hadiah" aria-labelledby="gift-heading" className={className}>
      {children(data.weddingGift, methods)}
    </section>;
  }
  const { accounts, address } = methods;
  const bankCards = <div className={styles.cards}>{accounts.map(account => <BankGiftCard key={account.id} account={account}/>)}</div>;
  return <section id="hadiah" aria-labelledby="gift-heading" className={styles.section}>
    <header><small>WEDDING GIFT</small><h2 id="gift-heading">{data.weddingGift.title ?? "Tanda Kasih"}</h2>
      <p>{data.weddingGift.description ?? "Doa restu Anda merupakan hadiah terindah bagi kami. Apabila berkenan memberikan tanda kasih, Anda dapat memilih cara berikut."}</p>
      {data.weddingGift.demo && <p><strong>Data contoh</strong> · Jangan melakukan transfer atau pengiriman.</p>}
    </header>
    {accounts.length > 0 && address ? <>
      <details><summary>Transfer Bank</summary>{bankCards}</details>
      <details><summary>Hadiah Fisik</summary><PhysicalGiftCard address={address}/></details>
    </> : address ? <PhysicalGiftCard address={address}/> : bankCards}
  </section>;
}
