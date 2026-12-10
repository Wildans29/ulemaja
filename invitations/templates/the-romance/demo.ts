import { demoExperience } from "../../shared/demoExperience";
import { allVisible, defaultRSVP, type InvitationData } from "../../types";
import { demoGift } from "../../shared/demoGift";

const gallery = [
  {
    "src": "/images/templates/the-romance/gallery-01.webp",
    "title": "Bersama",
    "alt": "Studi ilustrasi pasangan berdampingan, Letters from the Garden."
  },
  {
    "src": "/images/templates/the-romance/gallery-02.webp",
    "title": "Potret Mira",
    "alt": "Studi ilustrasi siluet mempelai perempuan, Letters from the Garden."
  },
  {
    "src": "/images/templates/the-romance/gallery-03.webp",
    "title": "Potret Arga",
    "alt": "Studi ilustrasi siluet mempelai laki-laki, Letters from the Garden."
  },
  {
    "src": "/images/templates/the-romance/gallery-04.webp",
    "title": "Ruang perayaan",
    "alt": "Studi ilustrasi panorama tempat perayaan, Letters from the Garden."
  },
  {
    "src": "/images/templates/the-romance/gallery-05.webp",
    "title": "Sepasang cincin",
    "alt": "Studi ilustrasi dua cincin beririsan, Letters from the Garden."
  },
  {
    "src": "/images/templates/the-romance/gallery-06.webp",
    "title": "Langkah berdua",
    "alt": "Studi ilustrasi pasangan di kejauhan, Letters from the Garden."
  }
];

export const demo: InvitationData = {
  "templateId": "the-romance",
  "metadata": {
    "name": "The Romance",
    "category": "Romantic Floral",
    "subject": "Arga & Mira",
    "intro": "Sepucuk surat dari taman",
    "story": "Di antara kelopak yang baru mekar, kami ingin mengucapkan janji dan berbagi sore bersama orang-orang terkasih."
  },
  "theme": {
    "name": "Letters from the Garden",
    "paper": "#FFF5EE",
    "ink": "#663D48",
    "accent": "#DCA5AD",
    "displayFont": "Georgia, serif"
  },
  ...demoExperience("2028-05-20T09:00:00+07:00", [{name:"Blush", color:"#dca5ad"}, {name:"Peach", color:"#eed3cd"}], gallery[0], [
    ["Setangkai aster", "Kertas pembungkus bunga pertama masih tersimpan di buku catatan kami."],
    ["Album kecil", "Kami menyelipkan kelopak kering dan tiket perjalanan di halaman yang sama."],
    ["Pita merah muda", "Sebuah kotak kecil terikat pita di antara buket bunga ulang tahun."],
    ["Taman yang mekar", "Di tengah harum bunga kami ingin mengucap janji bersama Anda."],
  ]),
  "timeZone": "Asia/Jakarta",
  "people": [
    {
      "name": "Mira",
      "shortName": "Mira",
      "role": "Mempelai perempuan",
      "portrait": gallery[1]
    },
    {
      "name": "Arga",
      "shortName": "Arga",
      "role": "Mempelai laki-laki",
      "portrait": gallery[2]
    }
  ],
  "coupleImage": gallery[0],
  "schedules": [
    {
      "title": "Upacara pernikahan",
      "time": "09.00 WIB"
    },
    {
      "title": "Jamuan keluarga",
      "time": "11.00 WIB"
    }
  ],
  "venue": {
    "name": "Taman Bunga Nusantara",
    "city": "Cianjur",
    "address": "Jl. Mariwati KM 7, Kawungluwuk, Sukaresmi, Kabupaten Cianjur, Jawa Barat",
    "mapQuery": "Taman Bunga Nusantara, Jl. Mariwati KM 7, Kawungluwuk, Sukaresmi, Kabupaten Cianjur, Jawa Barat"
  },
  "guest": {
    "name": "Tamu Undangan"
  },
  "cover": gallery[5],
  "galleryTitle": "Enam lembar kenangan",
  gallery,
  "quote": "Kita tumbuh perlahan, seperti bunga yang mengenal musimnya.",
  "closing": "Terima kasih telah menjadi bagian dari cerita kami.",
  music: { src: "", enabled: false, loop: true, title: "Piano dan dawai romantis", volumeControl: true },
  "guestbook": {
    "initialEntries": []
  },
  visible: allVisible, weddingGift: demoGift, rsvp: {...defaultRSVP,maxGuests:4},
};
