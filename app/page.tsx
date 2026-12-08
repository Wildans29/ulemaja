import Link from "next/link";
import { catalogItems } from "../invitations/registry";
import { DualPhoneMockup } from "../components/templates/DualPhoneMockup";
import { TemplateShowcase } from "../components/templates/TemplateShowcase";
import { HomeNav } from "../components/HomeNav";
import s from "./home.module.css";

const features = [
  ["Desain premium", "Satu cerita, enam bahasa visual.", <g key="design" fill="none"><rect x="23" y="21" width="46" height="62" rx="3"/><rect x="61" y="14" width="48" height="64" rx="3"/><path d="M68 67V39a17 17 0 0 1 34 0v28ZM32 69h18"/></g>],
  ["Galeri interaktif", "Buka album dan telusuri tiap gambar.", <g key="album"><path d="M15 28h46v47H15zm54-9h50v47H69z" fill="none"/><path d="m19 68 14-22 12 15 7-9 6 16zm53-6 15-24 9 13 6-8 12 19z"/></g>],
  ["Hitung mundur", "Waktu berjalan menuju hari istimewa.", <g key="clock"><circle cx="67" cy="48" r="31" fill="none"/><path d="M67 24v25l17 9M67 13v6M32 48h6m64 0h-6" fill="none"/></g>],
  ["RSVP", "Konfirmasi kehadiran di sesi demo.", <g key="rsvp" fill="none"><rect x="22" y="20" width="88" height="60" rx="7"/><path d="M33 37h53M33 49h30m-30 15h24m22-4 6 7 15-18"/></g>],
  ["Wedding Gift", "Rekening dan alamat contoh yang bisa disalin.", <g key="gift" fill="none"><rect x="13" y="20" width="108" height="62" rx="9"/><rect x="25" y="34" width="16" height="12" rx="3"/><path d="M25 64h12m7 0h12m7 0h12m7 0h12"/></g>],
  ["Google Maps", "Petunjuk menuju tempat perayaan.", <g key="map" fill="none"><path d="m12 32 34-9 34 9 40-10v48l-40 10-34-9-34 9zM46 24v46"/><path d="M86 35c0 9-12 21-12 21S62 44 62 35a12 12 0 1 1 24 0Z"/><circle cx="74" cy="35" r="3"/></g>],
  ["Buku tamu", "Ucapan hangat dari keluarga dan sahabat.", <g key="notes" fill="none"><path d="M15 19h73v33H37L23 63V52h-8zM49 59h48l13 12V58h6V37H94M25 32h50m-50 9h31"/></g>],
  ["Musik latar", "Diputar atas pilihan tamu jika audio tersedia.", <g key="audio">{[17,32,50,25,62,37,21,43,17].map((h,i)=><rect key={i} x={18+i*12} y={48-h/2} width="4" height={h} rx="2"/>)}</g>],
  ["Responsif", "Nyaman dari ponsel sampai layar lebar.", <g key="mobile" fill="none"><rect x="18" y="20" width="79" height="48" rx="3"/><path d="M50 68v10m-16 0h37"/><rect x="84" y="37" width="29" height="45" rx="5"/><path d="M95 74h8"/></g>],
] as const;

const faq = [
  ["Apa itu ULEMAJA?", "Katalog undangan digital premium dengan demo yang dapat dijelajahi langsung di browser."],
  ["Apakah undangan dapat dibuka di ponsel?", "Ya. Buka Live Preview untuk mencoba sampul, navigasi, dan album pada ukuran layar Anda."],
  ["Apa saja pilihan desain dan galeri?", "Enam edisi pernikahan memiliki identitas visual berbeda. Masing-masing memuat enam studi gambar demo dan galeri layar penuh."],
  ["Bagaimana cara kerja Wedding Gift?", "Tamu dapat menyalin rekening atau alamat hadiah yang ditampilkan. Semua informasi di katalog fiktif; ULEMAJA tidak memproses pembayaran."],
  ["Apakah RSVP disimpan secara online?", "Belum. Konfirmasi dan ucapan pada demo menggunakan state lokal dan hilang saat halaman dimuat ulang."],
];

export default function Home() {
  const collection = catalogItems().filter(item => item.edition <= 6);
  const [featured,, heritage] = collection;
  return <main id="home" className={s.home}>
    <HomeNav/>
    <section className={s.hero}><div className={s.heroCopy}>
      <p className={s.tag}><i/> ULEMAJA / INVITATION STUDIO</p>
      <h1>Setiap Momen,<br/><em>Ada Cerita.</em></h1>
      <p>Undangan digital premium yang mempertemukan desain, interaksi, dan cerita pribadi Anda.</p>
      <div className={s.actions}><Link className={s.primary} href="/templates">Jelajahi Template ↗</Link><Link href={featured.demoRoute}>Lihat Contoh Undangan →</Link></div>
    </div><figure className={s.device}><DualPhoneMockup design={featured} featured/><figcaption>STUDIO PREVIEW <span>01 / THE ETERNAL</span></figcaption></figure></section>
    <aside className={s.strip} aria-label="Keunggulan produk">{["Desain premium","Mobile friendly","Undangan interaktif","Pengalaman personal"].map(label=><span key={label}>◇ &nbsp; {label}</span>)}</aside>
    <section id="templates" className={s.light}><small>01 / INDEKS KOLEKSI</small><h2>Enam desain.<br/><em>Ceritamu sendiri.</em></h2><p className={s.lead}>Pilih edisi untuk melihat detail, atau langsung buka undangannya.</p><TemplateShowcase designs={collection}/></section>
    <section className={s.features} id="features"><small>02 / DI DALAM UNDANGAN</small><h2>Lebih dekat dengan <em>setiap tamu.</em></h2>
      <div className={s.bento}>{features.map(([name,desc,art],i)=><article key={name}><span>UM — 0{i+1}</span><svg viewBox="0 0 134 96" aria-hidden="true">{art}</svg><h3>{name}</h3><p>{desc}</p></article>)}</div>
    </section>
    <section className={s.light} id="alur"><small>03 / ALUR PRODUK</small><h2>Dari pilihan pertama <em>ke hari bahagia.</em></h2>
      <div className={s.steps}>{[["Pilih desain","Tersedia sekarang: jelajahi katalog dan coba demo langsung."],["Personalisasi undangan","Direncanakan: isi cerita, foto, dan detail acara melalui editor."],["Bagikan momen bahagia","Direncanakan: terbitkan undangan dan bagikan tautannya."]].map(([title,body],i)=><article key={title}><small>0{i+1}</small><h3>{title}</h3><p>{body}</p></article>)}</div><Link href="/templates" className={s.darkButton}>Bandingkan desain ↗</Link>
    </section>
    <section className={s.spotlight}><div><small>04 / EDISI WARISAN</small><h2>Di balik pintu <em>pendopo.</em></h2><p>Temukan The Javanese, dari garis gunungan hingga undangan berbingkai emas antik.</p><Link href={heritage.demoRoute} className={s.primary}>Masuk ke pendopo ↗</Link></div><DualPhoneMockup design={heritage}/></section>
    <section id="faq" className={s.light}><small>05 / FAQ</small><h2>Sebelum <em>memulai.</em></h2>{faq.map(([q,a])=><details className={s.faq} key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>
    <section id="pricing" className={s.closing}><small>ULEMAJA.ID</small><h2>Mulai cerita indahmu <em>bersama ULEMAJA.</em></h2><Link className={s.primary} href="/templates">Temukan Desainmu ↗</Link></section>
    <footer className={s.foot}><div><strong>ULEMAJA.</strong><p>Setiap Momen, Ada Cerita.</p><small>© 2026 ULEMAJA</small></div><nav aria-label="Koleksi undangan">{collection.map(item=><Link key={item.slug} href={item.previewRoute}>{item.category}</Link>)}</nav><Link href="/templates">Katalog lengkap ↗</Link></footer>
  </main>;
}
