# Phase 3 — audit frontend

Dasar: `c58a678`; branch lokal `feature/visual-excellence-qa`. Lingkup: enam edisi pernikahan, empat produk lain, alias katalog dan demo. Tidak ada backend.

## Perubahan

- RSVP memvalidasi kehadiran dan jumlah sebagai satu kombinasi; data fiktif berlaku hanya sepanjang sesi halaman.
- Tautan umum menjadi default; pilihan personal hanya tersedia untuk penerima tunggal yang dinormalisasi dan diizinkan konfigurasi.
- Navigasi mengikuti urutan renderer, target menerima fokus. Enam cerita fiktif, dekorasi per tema, scroll reveal bersama serta inventaris foto/musik.
- Paket perbandingan masih usulan; harga `null` ditampilkan apa adanya. Pemeriksaan slug dilakukan sebelum streaming, dengan registry yang sama.

## Bukti validasi

Baseline: tiga tes utilitas lulus sebelum perubahan perilaku. Hasil akhir pada Windows, Node 24.15.0, Next 16.5.0, Edge Chromium 158.0.4370.61:

| Pemeriksaan | Hasil |
|---|---|
| `npm ci` | Lulus setelah dev server yang mengunci modul native dihentikan; audit npm melaporkan 0 kerentanan. |
| `npm run lint`, `npx tsc --noEmit`, `npm run build` | Lulus. Build memproduksi 19 halaman statis, termasuk sepuluh produk. Cache Components dan personalisasi dinamis dipertahankan. |
| `npm run test:unit` | **5 lulus**: normalisasi nama, kalender UTC dan folding 75 byte, stream dan gate navigasi/hadiah, validasi RSVP, galeri kosong/tunggal. |
| `npm run test:e2e` | **14 lulus** di server produksi. Mencakup pencarian/filter/reset, switch preview, 10 produk, alias, canonical/OG, sitemap 12 entri, robots, favicon, noindex/no-referrer, dan status HTTP 404 untuk kedua jenis slug salah. |
| Privasi | Dua permintaan bersamaan menghasilkan nama masing-masing. Dicoba `Bapak Andi`, `Ibu Sari`, kosong, berulang, Unicode, panjang, dan teks mirip HTML. Tautan WhatsApp umum bersih; pilihan personal dan salin rekening dibaca kembali dari clipboard. |
| Interaksi | Enam demo: buka cover, fokus nav via keyboard ponsel, indikator aktif desktop, RSVP/guestbook, gift, map lazy, lightbox panah/Escape/fokus kembali, kalender Google dan file `.ics` nyata. Kegagalan gambar dan swipe sintetis diuji pada Minimalist. Kondisi waktu sebelum/hari-H/berlangsung/selesai dan simulasi tanggal tak terbaca diuji pada Eternal. |
| Responsif | Homepage, katalog, detail enam edisi, cover dan isi enam demo pada 320, 360, 375, 390, 430, 768, 1024, 1440, 1920 px. Tidak terdeteksi overflow horizontal halaman. CTA cover bisa dijangkau pada 320×480. Stress test mengganti **teks DOM** dengan nama/alamat fiktif panjang, bukan data produksi. |
| Aksesibilitas | Reduced motion aktif dalam E2E. Audit axe terarah 390×844 menemukan label nav Eternal rendah kontras; warna diperbaiki. Pemindaian section cerita, panduan, RSVP tidak melaporkan pelanggaran aturan kontras/label yang diperiksa. Ini bukan sertifikasi WCAG. |
| Screenshot | Capture produksi menghasilkan 20 WebP 390×844 dan 10 JPEG 1200×630; dimensi file diverifikasi. Retry cleanup menangani lock Crashpad sesaat di Windows. |

### Performa yang diukur

- 36 WebP galeri: masing-masing 640×800; total **574.424 byte**, rentang 6.476–33.742 byte. Tetap gunakan `sizes`, frame berdimensi dan fallback teks. Jangan mengganti gambar lebih besar tanpa audit ulang.
- Satu pengukuran lokal setelah membuka tiap demo di 390×844: sembilan resource JavaScript, `encodedBodySize` total 170.294 byte per navigasi. Output build saat audit berisi 14 chunk JS (800.639 byte di disk), tidak semuanya diminta per halaman. Font disajikan lokal melalui `next/font`; 11 WOFF2 di build, 146.464 byte di disk.
- Dalam sesi lokal yang membuka cover dan menggulir ke cerita, panduan dan RSVP, jumlah `layout-shift` tanpa recent input teramati 0 pada enam demo. Peta eksternal dimock. Ini bukan CLS populasi pengguna atau skor Lighthouse.
- Satu observer reveal per undangan, tanpa library animasi tambahan. Status nav memakai satu callback per animation frame saat scroll, dan countdown tidak menjadwalkan tick per detik sesudah mulai. Aset legacy yang belum terbukti tak terpakai tidak dihapus.

### Bukti visual — Love Story

| Edisi | Ponsel | Desktop |
|---|---|---|
| The Eternal | [390 px](qa/the-eternal-390.webp) | [1440 px](qa/the-eternal-1440.webp) |
| The Minimalist | [390 px](qa/the-minimalist-390.webp) | [1440 px](qa/the-minimalist-1440.webp) |
| The Javanese | [390 px](qa/the-javanese-390.webp) | [1440 px](qa/the-javanese-1440.webp) |
| The Royale | [390 px](qa/the-royale-390.webp) | [1440 px](qa/the-royale-1440.webp) |
| The Romance | [390 px](qa/the-romance-390.webp) | [1440 px](qa/the-romance-1440.webp) |
| The Cinematic | [390 px](qa/the-cinematic-390.webp) | [1440 px](qa/the-cinematic-1440.webp) |

## Batas

Belum ada foto final, rekaman berlisensi, atau siaran nyata. Perlu persetujuan pemilik untuk harga, cakupan paket, kredit aset dan akurasi visual budaya Jawa. Perangkat fisik, pembaca layar dan lembar berbagi native membutuhkan uji manual.

Firefox/WebKit, autoplay dan volume pada iOS, peta eksternal nyata, kondisi jaringan lambat, seluruh kombinasi zoom/kontras dan hit-testing setiap kontrol belum diverifikasi. Harga Royale, Romance dan Cinematic tetap `null`. Belum ada transaksi atau editor.

ESLint 9.39.5 kompatibel dengan peer range plugin React/import/JSX-a11y di `eslint-config-next` terpasang, tetapi lini 9 sudah EOL menurut npm. Migrasi lint berikutnya perlu satu set plugin yang mendukung major baru; tidak memakai `--force` atau mengabaikan peer dependency. Warning lockfile di luar repo tidak menggagalkan build.
