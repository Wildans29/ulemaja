"use client";
import type { CSSProperties } from "react";
import type { BankGiftAccount } from "../types";
import { CopyButton } from "./CopyButton";
import { bankPalette } from "./banks";
import s from "./bank-card.module.css";

export function BankCard({ account }: { account: BankGiftAccount }) {
  const palette = bankPalette(account.bankName);
  const style = {
    "--bank-start": palette.start,
    "--bank-end": palette.end,
    "--bank-text": palette.text,
  } as CSSProperties;
  return (
    <article className={s.card} style={style} data-light-text={palette.text === "#FFFFFF"}>
      <div className={s.top}>
        <span>{account.label ?? "Transfer bank"}</span>
        <span aria-hidden="true">✳</span>
      </div>
      <h3>{account.bankName}</h3>
      <span className={s.chip} aria-hidden="true" />
      <p className={s.number}>{account.accountNumber}</p>
      <div className={s.holder}>
        <span>Atas nama</span>
        <p>{account.accountHolder}</p>
      </div>
      <CopyButton
        text={account.accountNumber.replace(/\s/g, "")}
        label="Salin Rekening"
        success="Rekening berhasil disalin"
      />
    </article>
  );
}
