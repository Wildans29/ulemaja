# Arsitektur undangan ULEMAJA

The Eternal adalah acuan **perilaku**, bukan layout wajib. Template memilih urutan section, markup, dan ilustrasi; data serta aturan interaksi tidak perlu disalin.

## Dari registry sampai halaman

1. `invitations/registry.ts` mendaftarkan satu entri per slug: ID stabil, metadata katalog, harga, thumbnail, `previewRoute`, `demoRoute`, `theme`, `supportedFeatures`, `defaultData`, dan `loadComponent`.
2. `/templates` adalah halaman server yang mengirim hasil `catalogItems()` ke `app/templates/Catalog.tsx`. Filter, pencarian, dan pengurutan tetap di klien. Daftar kartu tidak membawa data keluarga, ucapan, atau komponen demo.
3. `/templates/[slug]` dan `/demo/[slug]` mencari entri lewat `getTemplate`. Slug tak dikenal menuju `notFound()`. Demo memuat renderer yang terpilih dan mengirim data serializable. Jangan mengimpor registry runtime ke komponen klien.
4. `invitations/templates/<slug>/demo.ts` merupakan data awal. `Template.tsx` di folder yang sama dapat menyusun tampilan khusus; keluarga desain dengan komposisi serupa dapat menunjuk renderer yang sama di `invitations/layouts/`. Tidak perlu file forwarder atau route baru.

## Kontrak data

### Pengalaman tamu (Phase 2)

`loveStory`, `saveTheDate`, `dressCode`, `liveStreaming`, `sharing` dan `personalization` bersifat opsional serta memiliki `enabled`. Data lama tetap valid. Gunakan `experienceLinks`, `LoveStory`, dan `GuestGuide` di renderer. Pengurutan visual milik renderer; aturan kalender, penerima, dan URL streaming berada di `shared/experience.ts`. `demoExperience` hanya menyusun data fiktif untuk enam edisi utama. Jangan gunakan default demo pada undangan personal di masa depan.

- `eventDate`, `eventEnd`, serta override kalender adalah waktu ISO dengan offset eksplisit; `timeZone` ialah zona IANA. Google Calendar dan `.ics` memakai instant UTC yang sama. Countdown berhenti menghitung detik setelah mulai dan memperbarui status satu kali saat selesai.
- Route demo menunggu `searchParams` di dalam Suspense. `to` menerima satu nama Unicode, maksimum 80 code point; data dasar registry tidak dimutasi. Share selalu mulai dengan URL demo kanonis umum. `sharing.includeGuest` dan personalisasi aktif mengizinkan pilihan eksplisit untuk menambahkan `to`. Demo memakai `noindex` dan `no-referrer`; sitemap hanya memuat halaman publik kanonis.
- `proxy.ts` memeriksa slug tunggal lewat registry sebelum respons mulai streaming. Slug yang salah ditulis ulang ke 404 bermerek. Alias lama tetap dikenali; proxy tidak membaca nama penerima.
- `dressCode.palette` berisi pasangan nama dan warna, `references` berupa `InvitationImage[]`. `liveStreaming` memerlukan URL HTTPS tanpa kredensial. Jadwal ditampilkan di zona acara dan tidak menyatakan siaran sedang aktif.
- `rsvp.maxGuests` mengaktifkan input jumlah tamu opsional, 1 sampai batas konfigurasi. `Wish.guestCount` mengikuti entri baru. Semua konfirmasi dan ucapan hilang ketika halaman dimuat ulang.
- `music.enabled`, `title`, dan `volumeControl` opsional. `src: ""` menyembunyikan pemutar. Untuk distribusi, siapkan rekaman original/berlisensi yang **mencakup hak komposisi dan rekaman**, penggunaan web komersial, serta kebutuhan atribusi. Simpan bukti izin, judul, kreator, dan ketentuan distribusi sebelum menambahkan file lokal. Pilihan artistik: piano akustik (Eternal), piano solo (Minimalist), gamelan lembut (Javanese), string quartet (Royale), gitar/piano ringan (Romance), ambient instrumental (Cinematic). Tidak ada lagu yang dibundel saat ini.

Kurasi homepage mengikuti `edition` 01–06: Eternal (botani), Minimalist (monokrom), Javanese (pendopo), Royale (klasik Eropa), Romance (taman bunga), Cinematic (film). Katalog juga memuat produk lama pada edisi 07–10. ID produk stabil terpisah dari nomor edisi. `getTemplate("garden-of-love")` mengembalikan entri Minimalist yang sama; jangan mendaftarkan kartu kedua untuk alias. Harga premium baru yang belum ditetapkan memakai `priceValue: null`, berbeda dari `0` untuk produk gratis.

Keluarga `invitations/layouts/folio/` memakai kontrak dan interaksi shared yang sama dengan renderer khusus. `folio.module.css` menentukan komposisi per slug; `layouts/editorial/Responses.tsx` menyediakan komposisi RSVP/buku tamu untuk kedua keluarga. Wedding Gift mengikuti token per tema. `GalleryImage` memberi fallback teks saat aset galeri gagal dimuat, dan dialog bersama menampilkan indeks terhadap jumlah gambar aktual.

`invitations/types.ts` mendefinisikan `InvitationData`. Isinya objek, array, string, angka, dan boolean; referensi komponen dan fungsi dimiliki registry, bukan data undangan.

| Field | Makna |
|---|---|
| `templateId`, `metadata`, `theme` | Slug stabil; identitas acara serta narasi; nama gaya, warna kertas/tinta/aksen dan font display |
| `people`, `coupleImage` | Pasangan atau orang yang dirayakan; nama pendek, peran, orang tua dan potret opsional. Acara nonpernikahan tidak perlu memalsukan pasangan. |
| `eventDate`, `timeZone`, `schedules`, `venue` | Tanggal pernikahan/acara dalam ISO dengan offset, zona tampilan IANA, agenda berurutan, alamat dan tujuan Maps |
| `guest`, `cover`, `gallery`, `galleryTitle` | Penerima dan media. `InvitationImage` berisi `src`, `alt`, `title`; galeri kosong diperbolehkan. |
| `quote`, `closing`, `music` | Kutipan, pesan penutup, lokasi audio dan pengulangan |
| `rsvp`, `guestbook` | Opsi kehadiran, batas panjang input, dan ucapan awal |
| `visible` | Sakelar tiap section, termasuk navigasi, branding, musik, peta, dan guestbook secara independen |

`supportedFeatures` menyatakan kemampuan renderer; `visible` menyatakan pilihan untuk satu undangan. Contoh: edisi editorial mendukung countdown tetapi demo bawaannya menyembunyikannya. Untuk menguji variasi, buat salinan `{ ...demo, visible: { ...demo.visible, cover: false } }`, bukan memodifikasi objek registry.

## Perilaku bersama (`invitations/shared/`)

### Wedding Gift

Gunakan `<WeddingGift data={data}/>` setelah RSVP dan sebelum guestbook. Layout editorial mempertahankan pasangan form/buku tamu dalam satu blok, kemudian menampilkan hadiah. Gunakan `giftMethods(data)` untuk memutuskan apakah navigasi Hadiah ditampilkan. Konfigurasi `weddingGift` opsional: jika tidak ada, `enabled: false`, atau `visible.weddingGift: false`, section tidak tampil. `bankTransfer.enabled` dan `physicalGift.enabled` mengendalikan metode secara independen. Akun tanpa nama bank, pemilik, atau nomor, serta alamat tanpa penerima atau jalan tidak ditampilkan.

`BankGiftAccount.accountNumber` dan `PhysicalGiftAddress.postalCode` adalah string. Hilangkan `phone` untuk merahasiakan nomor telepon. `BankGiftCard` dan `PhysicalGiftCard` dalam `WeddingGift.tsx` memakai `CopyButton`; hanya operasi salin yang berhasil menghasilkan pesan sukses. Logo bank opsional berupa URL aset lokal. Tampilan kartu mengikuti `--gift-surface`, `--gift-text`, dan `--gift-border`. Tidak ada pemrosesan pembayaran. Semua demo katalog memakai `shared/demoGift.ts` dengan `demo: true`.

Nomor edisi katalog (`edition`) dapat berbeda dari ID produk stabil. Simpan renderer dan `demo.ts` di `invitations/templates/<slug>/`; aset visual, termasuk ornamen SVG dan kedua screenshot, di `public/images/templates/<slug>/`. Musik berizin opsional di `public/music/<slug>.mp3`; `src: ""` menampilkan fallback tanpa meminta berkas. Ikuti langkah pendaftaran dan capture pada panduan pengembangan.

| Modul | Tanggung jawab |
|---|---|
| `InvitationCover` | Transisi cover, dukungan reduced motion, pembatalan animasi saat dilepas. Tombol pembuka memakai `data-open-invitation`. Layout editorial menggunakan cover inline dengan anchor. |
| `InvitationNavigation` | Landmark navigasi; `useInvitationNavigation` menyediakan state menu dan section aktif bila dibutuhkan. Template menyaring tautan sesuai section yang tampil. |
| `ScrollReveal` | Mengamati elemen dalam root undangan saja; observer diputus saat unmount. Konten tetap terbaca jika observer tidak tersedia. |
| `Countdown` | Menghitung sisa waktu dari tanggal absolut, berhenti di nol dan membersihkan timer. Slot angka dapat memakai desain kartu atau teks biasa. |
| `EventDetails`, `GoogleMaps` | Agenda melalui slot per jadwal; embed lazy dan tautan arah menggunakan tujuan yang sama. |
| `Gallery`, `GalleryLightbox` | Seleksi gambar, pembukaan modal dari thumbnail, panah/Escape, pemulihan scroll dan fokus. Slot galeri menerima `photo`, `index`, `select`, `open`. |
| `MusicPlayer` | Audio hanya atas tindakan tamu, dengan fallback jika berkas tidak tersedia. |
| `RSVPForm`, `useGuestbook`, `Guestbook` | Validasi dan reset form, penyimpanan ucapan dalam state React, serta slot kartu ucapan. Tidak ada persistensi atau permintaan jaringan. |
| `InvitationFooter` | Landmark penutup dengan slot konten dan tagline brand yang dapat digunakan ulang. |

Lihat [panduan pengembangan](TEMPLATE_DEVELOPMENT_GUIDE.md) dan [standar visual](DESIGN_STANDARDS.md).
