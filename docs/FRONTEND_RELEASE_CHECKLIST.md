# Checklist rilis frontend

1. Periksa branch, commit dasar dan working tree. Jangan jalankan tes peramban terhadap server pelanggan.
2. Gunakan versi Node yang didukung Next dan `npm ci`. Jalankan `npm run lint`, `npx tsc --noEmit`, `npm run test:unit` dan `npm run build`. Untuk checkout tanpa tipe route yang dihasilkan, jalankan `npx next typegen` sebelum `tsc`.
3. Instal Chromium (`npx playwright install chromium`) atau tentukan `SHOWCASE_BROWSER` ke executable Chromium lokal. Jalankan `npm run test:e2e` **sesudah build**. Server produksi pengujian memakai port lokal 3186.
4. Periksa enam edisi pada sembilan lebar; periksa juga ponsel pendek, landscape, keyboard, zoom, pembaca layar, kontras, safe area, Safari dan Firefox. Lampirkan hasil yang benar-benar dijalankan di laporan.
5. Cocokkan order nav ke DOM dan section aktif. Uji buka/tutup galeri, swipe, fokus kembali, gambar hilang, RSVP tidak hadir, batas jumlah, Maps dan arah. Periksa timer sebelum/saat/setelah acara serta unduhan kalender.
6. Periksa cache dan metadata dengan dua penerima berbeda, alias, slug salah, sitemap/robots, link umum dan personal. Jangan masukkan nama tamu sungguhan ke tes atau screenshot.
7. Validasi lisensi foto dan audio, kredit, bukti izin, harga dan isi paket dengan pemilik. Tanpa persetujuan, pertahankan ilustrasi, audio nonaktif dan harga `null`.
8. Jalankan `npm run showcase:capture`. Bandingkan cover 390×844, konten 390×844 dan desktop 1200×630 dengan demo aktual. Periksa katalog, detail, ukuran file dan OG kembali.
9. Catat blocker dan batas verifikasi. Commit, push, merge dan deploy memerlukan keputusan pemilik.
