# Standar undangan ULEMAJA

**Identitas bersama:** “Setiap Momen, Ada Cerita.” Setiap desain katalog perlu memiliki sampul, subjek acara, tanggal, dan aksen visual yang bisa dikenali sejak kartu katalog sampai halaman demo. Kartu di homepage dan katalog memakai dua tangkapan layar aktual dari demo: isi undangan di kiri bawah, sampul di kanan atas. Halaman detail tetap dapat memakai artwork sampul.

## Contoh penerapan: The Eternal

| Peran | Token pada `.eternal` | Penggunaan |
|---|---|---|
| Kertas ivory | `--eternal-ivory` · `#F8F5EC` | Hero, couple, galeri, dan guestbook |
| Tinta forest | `--eternal-forest` · `#263B32` | Nama, isi utama, tombol solid |
| Deep forest | `--eternal-deep` · `#1C3028` | Sampul, kutipan, countdown, penutup |
| Daun sage | `--eternal-sage` · `#A8B49B` | Ilustrasi dan bidang RSVP |
| Champagne gold | `--eternal-gold` · `#B99A69` | Garis 1 px, bingkai, dan ornamen |

Untuk tema berikutnya, pertahankan **peran** warna, lalu pilih palet dan ilustrasi yang sesuai dengan identitas baru. Definisikan token pada akar template. Pada latar terang, gunakan tinta gelap untuk teks kecil; simpan emas pucat untuk detail dekoratif.

**Tipografi.** Nama pasangan merupakan teks terbesar (`clamp(3.6rem, 8vw, 6rem)`). Serif reguler untuk judul; italic untuk kutipan dan ampersand. Sans-serif untuk formulir, navigasi, dan informasi praktis. Eyebrow pendek memakai spasi huruf; jangan memakai pola ini untuk paragraf, alamat panjang, atau isi ucapan.

**Ritme.** Padding vertikal section `clamp(4.5rem, 9vw, 8rem)`, gutter ponsel 20–24 px. Lebar isi mengikuti kebutuhan: formulir satu kolom hingga 36 rem, pasangan hingga 56 rem, galeri hingga 64 rem. Selang-selingkan bentang foto, teks terpusat, dan susunan dua kolom; pertahankan urutan baca yang masuk akal pada ponsel.

**Tombol dan kartu.** Aksi utama berupa bidang forest dengan teks ivory, atau outline emas pada sampul gelap. Gunakan tautan untuk perpindahan lokasi dan tombol untuk perubahan state. Sasaran sentuh utama minimal 44 × 44 px; sediakan fokus keyboard terlihat. Kartu acara dan form berbagi border tipis dan permukaan semiopak. Kartu ucapan memakai gradasi kertas dan harus dapat membungkus teks panjang tanpa spasi.

## Pola komponen

| Referensi pada implementasi | Kontrak yang dapat dipakai kembali |
|---|---|
| `BotanicalHeading`, `BotanicalDivider`, `Sprig`, `BotanicalOrnament` | Judul tetap berupa teks HTML. Ilustrasi dekoratif tidak dibacakan pembaca layar, tidak mengambil ruang konten atau menangkap klik. Ganti ilustrasinya per tema. |
| Cover + navigasi | Sebelum undangan dibuka, kontrol di balik cover tidak dapat difokuskan. Setelah dibuka, pindahkan fokus ke awal undangan. Navbar sticky, anchor dengan offset, menu kecil dengan status expanded, dan penanda bagian aktif. |
| `Countdown`, `AnimatedNumber` | Gunakan waktu dengan offset zona eksplisit. Turunkan sisa waktu dari jam aktual, batasi di nol, dan hentikan timer saat selesai atau saat unmount. Render angka tabular; jangan mengumumkan setiap detik ke pembaca layar. |
| Bingkai gambar + galeri | Tentukan rasio sebelum gambar dimuat. Thumbnail memakai `cover`, lightbox memakai `contain`. Dialog modal mendukung panah, Escape, tombol layar sentuh, dan pemulihan fokus ke thumbnail asal. |
| RSVP + guestbook | Label terhubung ke field, trim masukan, tolak teks kosong, tampilkan konfirmasi dan ucapan terbaru di urutan pertama. Di demo, nyatakan bahwa data hilang setelah halaman dimuat ulang. |
| Musik + peta | Musik mulai atas tindakan pengguna. Kegagalan audio memiliki pesan yang dapat ditutup. Iframe peta dimuat secara lazy; tautan arah tetap tersedia terpisah dan memakai tujuan yang sama. |

Implementasi referensi berada di `invitations/templates/the-eternal/`. Lihat `Botanical.tsx` untuk ornamen dan countdown, `PhotoGrid.tsx` untuk komposisi foto, dan `Template.tsx` untuk urutan section. Showcase mengambil `preview` dari registry; halaman detail mengambil `thumbnail`. Layout editorial yang digunakan lima desain lain berada di `invitations/layouts/editorial/`.

## Gerak, aset, dan pemeriksaan rilis

Homepage memakai deep forest `#10241C`, sage, ivory dan champagne, dengan mesh/radial glow, grid tipis, tipografi Geist dan aksen serif. CSS homepage terisolasi di `app/home.module.css`. Navbar sticky memakai disclosure native di ponsel; mockup hanya memuat screenshot WebP, bukan iframe. Bento menggunakan ilustrasi SVG ringan, bukan instance form atau peta hidup. Editor dan penerbitan harus disebut rencana. Animasikan transform/opacity dan pertahankan konten serta kontrol saat reduced motion.

Uji homepage, sampul, isi, navigasi dan album pada **320, 360, 375, 390, 430, 768, 1024, 1440, dan 1920 px**. Enam edisi pernikahan memakai `gallery-01.webp` sampai `gallery-06.webp`; gambar botani JPG dan ilustrasi lama yang sudah dirujuk di luar galeri tidak perlu dipindah.

- Animasikan opacity dan transform. Reveal sekali ketika section masuk viewport. Pada `prefers-reduced-motion: reduce`, buka cover langsung, hentikan animasi angka/reveal, dan gunakan scroll biasa.
- Simpan aset demo di `public/images/templates/<slug>/`. Pada The Eternal: `cover.jpg` (4:5), `couple.jpg` (16:9), `groom.jpg`, `bride.jpg`, dan `gallery-01.webp` hingga `gallery-06.webp`. Ilustrasi memakai nama dasar yang sama dengan ekstensi `.svg`. Tempatkan subjek di area tengah agar crop thumbnail tidak memotong wajah. Perbarui alt dan keterangan sesuai foto final.
- Musik opsional: `public/music/the-eternal.mp3`. Gunakan foto dan rekaman dengan izin publikasi katalog. Nama keluarga, tanggal, waktu, dan venue pada demo merupakan contoh.
- Periksa lebar **360, 375, 390, 430, 768, 1024, dan 1440 px**, serta satu layar pendek dengan cover yang perlu digulir. Cek nama panjang, target sentuh, crop gambar, tampilan dialog, urutan Tab, dan empat kolom countdown.
- Uji alur katalog → preview → demo dari build produksi. Coba RSVP kosong dan hanya-spasi, ucapan panjang, semua kontrol galeri, audio hilang/tersedia, dan link arah. Catat hasil lint global terpisah dari hasil build dan uji browser.
## Pemeriksaan visual Phase 3

Sebelum mengganti aset, cocokkan komposisi: album botani berbingkai ivory, garis editorial monokrom, panel pendopo berukir, lengkung dan monogram kerajaan, album bunga berlapis, atau prolog layar lebar. Konten harus terbaca sebelum animasi dan dengan reduced motion. Pastikan navigasi tetap terjangkau saat nama panjang dan layar pendek. Lihat [inventaris](ASSET_INVENTORY.md) serta [laporan](FRONTEND_QA_REPORT.md).
