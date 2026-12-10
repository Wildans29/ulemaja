import Link from "next/link";
import { catalogItems } from "../invitations/registry";
// import { DualPhoneMockup } from "../components/templates/DualPhoneMockup";
import { HeroCarousel } from "../components/templates/HeroCarousel";
import { TemplateShowcase } from "../components/templates/TemplateShowcase";
import { HomeNav } from "../components/HomeNav";
import s from "./home.module.css";

export const metadata = { alternates: { canonical: "/" } };

const features = [
  [
    "Undangan Personal",
    "Sambut setiap tamu dengan nama mereka untuk memberikan kesan yang lebih personal.",
    <g key="design" fill="none">
      <rect x="23" y="21" width="46" height="62" rx="3" />
      <rect x="61" y="14" width="48" height="64" rx="3" />
      <path d="M68 67V39a17 17 0 0 1 34 0v28ZM32 69h18" />
    </g>,
  ],
  [
    "Galeri & Kisah Cinta",
    "Abadikan perjalanan cinta Anda melalui galeri foto dan kisah yang penuh makna.",
    <g key="album">
      <path d="M15 28h46v47H15zm54-9h50v47H69z" fill="none" />
      <path d="m19 68 14-22 12 15 7-9 6 16zm53-6 15-24 9 13 6-8 12 19z" />
    </g>,
  ],
  [
    "Save the Date",
    "Hitung mundur menuju hari bahagia dan simpan jadwal acara dengan mudah.",
    <g key="clock">
      <circle cx="67" cy="48" r="31" fill="none" />
      <path d="M67 24v25l17 9M67 13v6M32 48h6m64 0h-6" fill="none" />
    </g>,
  ],
  [
    "RSVP Online",
    "Permudah tamu memberikan konfirmasi kehadiran melalui undangan interaktif.",
    <g key="rsvp" fill="none">
      <rect x="22" y="20" width="88" height="60" rx="7" />
      <path d="M33 37h53M33 49h30m-30 15h24m22-4 6 7 15-18" />
    </g>,
  ],
  [
    "Wedding Gift",
    "Berikan kemudahan bagi tamu untuk mengirimkan hadiah melalui transfer rekening atau pengiriman hadiah fisik.",
    <g key="gift" fill="none">
      <rect x="13" y="20" width="108" height="62" rx="9" />
      <rect x="25" y="34" width="16" height="12" rx="3" />
      <path d="M25 64h12m7 0h12m7 0h12m7 0h12" />
    </g>,
  ],
  [
    "Lokasi & Navigasi",
    "Bantu tamu menemukan lokasi acara dengan mudah melalui petunjuk arah Google Maps.",
    <g key="map" fill="none">
      <path d="m12 32 34-9 34 9 40-10v48l-40 10-34-9-34 9zM46 24v46" />
      <path d="M86 35c0 9-12 21-12 21S62 44 62 35a12 12 0 1 1 24 0Z" />
      <circle cx="74" cy="35" r="3" />
    </g>,
  ],
  [
    "Ucapan & Doa",
    "Hadirkan ruang untuk berbagi doa, harapan, dan pesan hangat dari orang-orang terkasih.",
    <g key="notes" fill="none">
      <path d="M15 19h73v33H37L23 63V52h-8zM49 59h48l13 12V58h6V37H94M25 32h50m-50 9h31" />
    </g>,
  ],
  [
    "Musik Pilihan",
    "Lengkapi suasana undangan dengan alunan musik yang menemani kisah cinta Anda.",
    <g key="audio">
      {[17, 32, 50, 25, 62, 37, 21, 43, 17].map((h, i) => (
        <rect key={i} x={18 + i * 12} y={48 - h / 2} width="4" height={h} rx="2" />
      ))}
    </g>,
  ],
  [
    "Desain Responsif",
    "Nikmati tampilan undangan yang elegan dan nyaman di berbagai perangkat, kapan saja dan di mana saja.",
    <g key="mobile" fill="none">
      <rect x="18" y="20" width="79" height="48" rx="3" />
      <path d="M50 68v10m-16 0h37" />
      <rect x="84" y="37" width="29" height="45" rx="5" />
      <path d="M95 74h8" />
    </g>,
  ],
] as const;

const faq = [
  ["Apa itu ULEMAJA?", "ULEMAJA adalah platform undangan digital premium yang menghadirkan koleksi desain elegan dan interaktif untuk melengkapi momen istimewa Anda."],
  ["Apakah undangan dapat dibuka di semua perangkat?", "Undangan ULEMAJA dirancang responsif agar dapat dinikmati dengan nyaman melalui smartphone, tablet, laptop, maupun komputer."],
  ["Apa saja pilihan desain undangan yang tersedia?", "ULEMAJA menghadirkan beragam koleksi desain dengan karakter visual yang unik. Anda dapat menjelajahi setiap koleksi melalui Live Preview sebelum menentukan pilihan."],
  [
    "Bagaimana cara kerja fitur Wedding Gift?",
    "Fitur Wedding Gift memungkinkan tamu melihat dan menyalin informasi rekening maupun alamat pengiriman hadiah. ULEMAJA tidak memproses transaksi secara langsung. Informasi pada halaman preview hanya berupa contoh.",
  ],
  ["Bagaimana cara kerja RSVP dan ucapan tamu?", "Tamu dapat mencoba memberikan konfirmasi kehadiran, doa, dan ucapan melalui halaman preview. Saat ini, penyimpanan data secara permanen masih dalam tahap pengembangan."],
  ["Apakah saya bisa melihat undangan sebelum memilih desain?", "Tentu. Setiap koleksi dilengkapi dengan Live Preview agar Anda dapat menjelajahi tampilan dan pengalaman undangan sebelum menentukan desain favorit."],
];

export default function Home() {
  const collection = catalogItems().sort((a, b) => a.edition - b.edition);
  const [featured] = collection;
  return (
    <main id="home" className={s.home}>
      <HomeNav />
      <section className={s.hero}>
        <div className={s.heroCopy}>
          <p className={s.tag}>
            <i /> ULEMAJA
          </p>

          <h1>
            Awali Cerita,
            <br />
            <em>Abadikan Cinta.</em>
          </h1>

          <p>Undangan digital premium yang mempertemukan desain, interaksi, dan cerita pribadi Anda.</p>

          <div className={s.actions}>
            <Link className={s.primary} href="/templates">
              Jelajahi Template ↗
            </Link>

            <Link href="#templates">Lihat Koleksi Undangan →</Link>
          </div>
        </div>

        <HeroCarousel designs={collection} />
      </section>
      <aside className={s.strip} aria-label="Keunggulan produk">
        {["Desain premium", "Mobile friendly", "Undangan interaktif", "Pengalaman personal"].map((label) => (
          <span key={label}>◇ &nbsp; {label}</span>
        ))}
      </aside>
      <section id="templates" className={s.light}>
        <small>01 / KOLEKSI EKSKLUSIF</small>
        <h2>
          Beragam desain.
          <br />
          <em>Satu cerita cinta.</em>
        </h2>
        <p className={s.lead}>Temukan koleksi undangan digital eksklusif yang mencerminkan karakter, keindahan, dan kisah cinta Anda.</p>
        <TemplateShowcase designs={collection} />
      </section>
      <section className={s.features} id="features">
        <small>02 / FITUR UNGGULAN</small>
        <h2>
          Lebih dari sekadar <br />
          <em>Undangan.</em>
        </h2>
        <div className={s.bento}>
          {features.map(([name, desc, art], i) => (
            <article key={name}>
              <span>{String(i + 1).padStart(2, "0")}</span>
              <svg viewBox="0 0 134 96" aria-hidden="true">
                {art}
              </svg>
              <h3>{name}</h3>
              <p>{desc}</p>
            </article>
          ))}
        </div>
      </section>
      <section className={`${s.light} ${s.workflow}`} id="alur">
        <small>03 / CARA KERJA</small>
        <h2>
          Tiga Langkah, <br /> <em>Sejuta kenangan.</em>
        </h2>
        <div className={s.steps}>
          {[
            ["Pilih Desain Favorit", "Temukan desain undangan yang mencerminkan karakter dan kisah cinta Anda."],
            ["Personalisasi Undangan", "Segera hadir: lengkapi undangan dengan kisah cinta, foto, dan detail hari bahagia Anda."],
            ["Bagikan Kebahagiaan", "Segera hadir: bagikan undangan istimewa kepada keluarga, sahabat, dan orang-orang terkasih."],
          ].map(([title, body], i) => (
            <article key={title}>
              <small>{String(i + 1).padStart(2, "0")}</small>
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
        <Link href="/templates" className={s.darkButton}>
          Temukan Desain Favorit ↗
        </Link>
      </section>
      <section id="faq" className={`${s.light} ${s.faqSection}`}>
        <small>04 / FAQ</small>
        <h2>
          Pertanyaan yang <em>sering diajukan.</em>
        </h2>
        {faq.map(([q, a]) => (
          <details className={s.faq} key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </section>
      <footer className={s.foot}>
        <div>
          <strong>ULEMAJA.</strong>
          <p>Awali Cerita, Abadikan Cinta.</p>
          <p>© 2026</p>
        </div>
      </footer>
    </main>
  );
}
