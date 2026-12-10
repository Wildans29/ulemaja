import Link from "next/link";

export default function NotFound() {
  return <main className="grid min-h-svh place-content-center gap-5 bg-[#10241c] p-8 text-[#f8f5ec]">
    <small>ULEMAJA / 404</small><h1 className="font-serif text-4xl">Halaman tidak ditemukan.</h1>
    <p>Setiap Momen, Ada Cerita.</p><Link className="min-h-11 underline" href="/templates">Jelajahi koleksi undangan →</Link>
  </main>;
}
