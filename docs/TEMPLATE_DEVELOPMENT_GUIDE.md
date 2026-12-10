# Menambahkan template yang telah disetujui

1. Pilih ID dan slug unik. Periksa `invitations/registry.ts`; jangan mengubah ID, harga, atau URL produk yang sudah ada untuk memakai ulang posisinya.
2. Buat `invitations/templates/<slug>/demo.ts` dengan `export const demo: InvitationData`. Mulai dari **kontrak** The Eternal, bukan salinan komponen interaktifnya. Isi tanggal dengan offset dan zona IANA, opsi kehadiran yang tidak kosong, tujuan peta, serta `alt` yang menggambarkan gambar.
3. Masukkan `cover`, `gallery-1`, … dalam `public/images/templates/<slug>/`; tambahkan foto pasangan dan potret bila digunakan. Simpan musik opsional di `public/music/<slug>.mp3`. Simpan **URL publik** tanpa `public/` dalam data. Sinkronkan data dan berkas saat mengganti ekstensi.
4. Tentukan tema di `demo.theme`. Gunakan CSS Module untuk desain baru atau selector berakar pada kelas unik undangan. Pilih renderer keluarga yang sudah sesuai; untuk komposisi baru export default `Template({ data })` dari `Template.tsx`. Jangan menambah selector template ke `app/globals.css`.
5. Gunakan komponen dan hooks dari `invitations/shared/`. `RSVPForm` membaca `name`, `attendance`, `message` dari form HTML; gunakan `required`, `maxLength`, dan opsi dari `data.rsvp`. Berikan callback `add` milik `useGuestbook`. Pada galeri, panggil `open(index, event.currentTarget)` dari tombol agar fokus kembali ke pemicu yang benar.
6. Daftarkan satu entri `define(...)` di registry. Gunakan loader eksplisit `() => import("./templates/<slug>/Template")` atau loader layout bersama. Kartu katalog, preview, dan demo menggunakan entri itu. Homepage adalah kurasi terpisah.
7. Coba data alternatif sebelum merilis: cover mati, RSVP tanpa guestbook dan sebaliknya, agenda tanpa peta, galeri kosong, potret opsional hilang, waktu acara lewat, dan audio tidak tersedia. Periksa juga tautan navigasi setelah section disembunyikan.
8. Jalankan `npm run lint`, `npx --no-install tsc --noEmit --incremental false`, dan `npm run build`. Jalankan `npm run start` lalu telusuri `/` → `/templates` → `/templates/<slug>` → `/demo/<slug>`. Uji filter harga/kategori, keyboard, reduced motion, fokus dialog, validasi RSVP, dan seluruh lebar dalam [standar desain](DESIGN_STANDARDS.md).

Jangan menambahkan route per template, skema data khusus renderer, atau penyimpanan permanen untuk menyelesaikan pekerjaan presentasi.

Untuk edisi berikutnya, pilih **ID dan nomor edisi yang belum terpakai**; 07–10 sudah dipakai koleksi lama. Pilih loader `loadFolio`, `loadEditorial`, atau renderer khusus. Masukkan enam gambar demo berbeda (`gallery-01.webp` … `gallery-06.webp`) dengan izin yang jelas; cover/potret dapat menggunakan referensi ke elemen galeri agar tidak menggandakan berkas. Jika foto belum tersedia, gunakan ilustrasi berlabel dan siapkan enam prompt serta brief identitas pasangan. Lihat [daftar brief](GALLERY_ASSET_PROMPTS.md). Uji juga galeri kosong dan galeri satu gambar; jumlah enam tidak diberlakukan pada pengguna.

## Showcase smartphone

Capture juga menghasilkan `preview-desktop.jpg` (1200 × 630) untuk opsi desktop dan Open Graph. Gunakan data demo tanpa `to` untuk seluruh screenshot. Setelah capture pertama untuk slug baru, rebuild sebelum deployment agar seluruh aset terdeteksi pada startup produksi.

Setiap template baru mendukung semua 15 `sections` di `invitations/types.ts`, termasuk Wedding Gift. Tambahkan konfigurasi hadiah contoh pada `demo.ts`; jangan gunakan rekening atau alamat pribadi. Periksa dua metode, satu metode, serta section dan navigasi ketika konfigurasi kosong/nonaktif.

Sebelum menerbitkan kartu baru atau sesudah mengubah desain, perbarui screenshot dari build produksi lokal:

```sh
npm run build
npm run showcase:capture
```

Untuk memperbarui satu kartu saja: `npm run showcase:capture -- the-eternal`. Gunakan Node.js 22+ dan Edge, Chrome, atau Chromium. Jika browser tidak terdeteksi, arahkan variabel lingkungan `SHOWCASE_BROWSER` ke executable browser.

Alat ini membuka server dan browser sementara, membaca tautan demo dari katalog, lalu mengambil dua screenshot 390 × 844 px. Pada renderer, beri section sampul atribut `data-showcase="cover"` dan satu section isi `data-showcase="content"`. Cover modal memakai tombol `data-open-invitation`. Pastikan kedua section aktif pada data demo. Setelah font dan gambar yang terlihat siap, hasil ditulis sebagai `preview-cover.webp` dan `preview-content.webp` di `public/images/templates/<slug>/`. Periksa hasilnya sebelum menerbitkan kartu.

`define()` di registry membentuk URL `preview.coverImage` dan `preview.contentImage` dari slug, memakai `background` dari entri dan `accentColor` dari tema. Gunakan `TemplateShowcase` untuk grid dan `DualPhoneMockup` untuk sorotan hero. Tautan visual membuka detail produk, sedangkan **Live Preview** pada kartu membuka `demoRoute`. Periksa kedua layar, fokus keyboard, reduced motion, dan grid satu/dua/tiga kolom pada semua viewport standar.
## Pemeriksaan integrasi

Sisipkan tautan Kisah dan Panduan pada posisi section sebenarnya. Pasang satu `ScrollReveal` setelah cover terbuka. Untuk RSVP gunakan `RSVPForm`; tempatkan slot jumlah tamu setelah pilihan kehadiran. Cerita fiktif, judul trek dan palet milik masing-masing dataset. Jangan memasang `src` musik sampai berkas dan hak pemakaian diverifikasi.

Jalankan [checklist rilis](FRONTEND_RELEASE_CHECKLIST.md) untuk katalog, demo, alias, harga kosong dan metadata. Definisi paket konsep ada di `invitations/pricing.ts`; harga produk tetap berasal dari registry.
