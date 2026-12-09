"use client";
import Link from "next/link";

export default function ErrorPage({retry}: {error:unknown; retry:()=>void}) {
  return <main className="grid min-h-svh place-content-center gap-4 bg-[#f8f5ec] p-8 text-[#263b32]">
    <small>ULEMAJA</small><h1 className="font-serif text-3xl">Halaman belum dapat ditampilkan.</h1>
    <button className="min-h-11 border" type="button" onClick={retry}>Coba lagi</button><Link className="min-h-11 underline" href="/templates">Kembali ke katalog</Link></main>;
}
