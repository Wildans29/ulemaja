# The Javanese — Puspa Kadaton Signature Edition V2.0

## Yang tampil di demo

Ilustrasi berada di `public/images/templates/the-javanese/`. Font lokal Great Vibes dan Cormorant Garamond beserta lisensi masing-masing berada di `public/fonts/`. Audio `public/music/javanese.mp3` (Serambi — Javanese Instrumental) mulai setelah tamu membuka undangan.

| Sumber | Pemakaian |
| --- | --- |
| `cover.webp` 941×1672 | Sampul, termasuk pintu yang menyatu dengan pendopo. Kamera mendekat, disusul transisi cahaya. Potongan `scenery/garden.webp` 941×886 dipakai kembali dengan gradasi senja di penutup. |
| `hero.webp` 1122×1402 | Hero, potret `bride.webp` dan `groom.webp` 412×588, detail sulaman dan ukiran. |
| `botanical/melati.webp` 941×1672, alfa | Master untuk cabang kiri/kanan, bunga bawah dan teratai transparan di `botanical/`. |

Turunan termasuk `textures/paper.webp`, `architecture/carving.webp`, detail payung dan pasangan di `gallery/`. Ornamen memadukan SVG gunungan dan ukiran Heritage dengan `ornaments/jasmine.svg`.

Delapan komposisi album adalah pasangan, Laras, Bagas, taman, ranting, sulaman, payung dan teratai. Ini potongan tiga ilustrasi, bukan delapan lukisan independen. Enam `gallery-0*.webp` Heritage di akar folder tetap diarsipkan. Pembuatan ilustrasi baru gagal karena autentikasi layanan gambar.

## Brief produksi untuk aset yang belum tersedia

Awali setiap prompt dengan: **Cat air di kertas gading bertekstur halus, suasana pernikahan Jawa gaya Surakarta, warna soga, jati, hijau daun dan emas antik redup, tepian basah lembut, cahaya alami. Tanpa tipografi, tanda air atau bingkai. Ikuti perspektif dan busana referensi.**

| Target baru | Dimensi dan alfa | Lanjutan prompt |
| --- | --- | --- |
| `scenery/courtyard-wide.webp` | 2560×1440, 16:9, opak | Pelataran joglo simetris di antara kolam teratai dan payung upacara, pegunungan berkabut jauh, sisakan langit lapang di tengah atas untuk teks. |
| `architecture/entrance.webp` | 1440×2560, 9:16, opak | Pendopo pagi dari depan, ambang jati terbuka ke serambi bercahaya, tanpa daun pintu, titik hilang persis di tengah. |
| `architecture/door-left.webp`, `door-right.webp` | masing-masing 1440×2560, 9:16, alfa | Lukis masing-masing daun pintu jati berukir pada koordinat ambang yang sama dengan entrance, engsel di sisi luar. Hanya satu daun per lapisan, latar transparan tanpa bayangan persegi. |
| `scenery/panggih.webp` | 1600×1200, 4:3, opak | Pertemuan pengantin dalam prosesi panggih di bawah ukiran pendopo, keluarga menyaksikan dari sisi, rangkaian melati dan batik soga. |
| `scenery/sunset.webp` | 1440×1920, 3:4, opak | Pendopo kala senja, pantulan langit jingga lembut di kolam teratai, daun di sudut bawah, tengah gelap tenang untuk tulisan penutup. |
| `gallery/gallery-01.webp` … `gallery-08.webp` | masing-masing 1200×1500, 4:5, opak | Buat satu adegan per berkas: saling pandang; Laras dengan paes dan melati; Bagas dengan blangkon dan beskap; berjalan di taman; meronce melati; detail sulaman emas; berdua di bawah payung; siluet di tepi kolam. Jaga wajah pasangan sesuai referensi. |

Simpan master berlapis, ekspor WebP sRGB dan periksa tepi alfa pada latar terang serta gelap. Tinjau ketepatan adat dan hak publikasi gambar serta musik. Sesuaikan `demo.ts` (termasuk alt, judul, posisi) dan tambahkan lapisan pintu yang sejajar di `Scenery.tsx` sebelum mengaktifkan animasi pintu. Sediakan tampilan statis untuk reduced motion. Verifikasi ulang pada 320 px dan desktop, lalu jalankan `npm run build` dan `npm run showcase:capture -- the-javanese`.
