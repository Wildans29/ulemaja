# ULEMAJA

**Setiap Momen, Ada Cerita.** Frontend katalog undangan digital di ulemaja.id. Enam edisi pernikahan dan empat produk katalog lain memakai satu registry, data lokal, dan route preview bersama.

## Menjalankan project

Gunakan Node.js 22+ dan npm. Jalankan `npm ci`, lalu `npm run dev`. Untuk produksi lokal jalankan `npm run build` dan `npm start`. `SITE_URL` opsional (default `https://ulemaja.id`) menentukan origin metadata, robots, dan sitemap pada waktu build. Tidak memerlukan kredensial layanan eksternal.

- `/templates` — katalog.
- `/templates/the-eternal` — pratinjau ponsel, desktop, dan informasi produk.
- `/demo/the-eternal?to=Bapak+Andi` — contoh sampul personal. Nama tidak disimpan. Tamu dapat membuka kalender, menyalin tautan, serta mencoba RSVP dan Wedding Gift fiktif.

## Verifikasi dan aset

Jalankan `npm run test:unit` untuk utilitas dan `npm run test:e2e` sesudah build untuk alur Playwright produksi. Gunakan Chromium Playwright atau `SHOWCASE_BROWSER`. [Laporan QA](docs/FRONTEND_QA_REPORT.md), [checklist rilis](docs/FRONTEND_RELEASE_CHECKLIST.md), dan [inventaris aset](docs/ASSET_INVENTORY.md) memisahkan hasil uji dari persetujuan yang masih diperlukan.

Jalankan `npm run lint`, `npx tsc --noEmit`, `npm run build`. Setelah mengubah tampilan, jalankan `npm run showcase:capture` atau `npm run showcase:capture -- the-eternal` dengan Chromium/Chrome/Edge lokal, lalu build ulang. Capture memproduksi dua WebP ponsel serta satu JPEG desktop per slug.

Semua 36 gambar galeri pernikahan saat ini **ilustrasi**, bukan fotografi final. Tidak ada rekaman musik atau URL siaran aktif yang dibundel. Demo tidak menyimpan data online atau memproses pembayaran.

Lihat [arsitektur dan lisensi musik](docs/TEMPLATE_ARCHITECTURE.md), [panduan template](docs/TEMPLATE_DEVELOPMENT_GUIDE.md), [standar desain](docs/DESIGN_STANDARDS.md), dan [brief fotografi](docs/GALLERY_ASSET_PROMPTS.md).
