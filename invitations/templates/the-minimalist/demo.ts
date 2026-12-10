import { demoExperience } from "../../shared/demoExperience";
import { allVisible, defaultRSVP, type InvitationData } from "../../types";
import { demoGift } from "../../shared/demoGift";

const gallery = [
  {
    "src": "/images/templates/the-minimalist/gallery-01.webp",
    "title": "Bersama",
    "alt": "Studi ilustrasi pasangan berdampingan, Monochrome Editorial."
  },
  {
    "src": "/images/templates/the-minimalist/gallery-02.webp",
    "title": "Potret Anisa",
    "alt": "Studi ilustrasi siluet mempelai perempuan, Monochrome Editorial."
  },
  {
    "src": "/images/templates/the-minimalist/gallery-03.webp",
    "title": "Potret Raka",
    "alt": "Studi ilustrasi siluet mempelai laki-laki, Monochrome Editorial."
  },
  {
    "src": "/images/templates/the-minimalist/gallery-04.webp",
    "title": "Ruang perayaan",
    "alt": "Studi ilustrasi panorama tempat perayaan, Monochrome Editorial."
  },
  {
    "src": "/images/templates/the-minimalist/gallery-05.webp",
    "title": "Sepasang cincin",
    "alt": "Studi ilustrasi dua cincin beririsan, Monochrome Editorial."
  },
  {
    "src": "/images/templates/the-minimalist/gallery-06.webp",
    "title": "Langkah berdua",
    "alt": "Studi ilustrasi pasangan di kejauhan, Monochrome Editorial."
  }
];

export const demo: InvitationData = {
  "templateId": "the-minimalist",
  "metadata": {
    "name": "The Minimalist",
    "category": "Modern Minimalist",
    "subject": "Raka & Anisa",
    "intro": "Ruang di antara kita",
    "story": "Di antara garis kota dan langkah kecil sehari-hari, kami menemukan rumah pada satu sama lain."
  },
  "theme": {
    "name": "Monochrome Editorial",
    "paper": "#F8F7F4",
    "ink": "#171717",
    "accent": "#D8D5CF",
    "displayFont": "system-ui, sans-serif"
  },
  ...demoExperience("2028-02-19T09:00:00+07:00", [{name:"Stone", color:"#d8d5cf"}, {name:"Charcoal", color:"#333333"}], gallery[0], [
    ["Di peron kota", "Kereta yang terlambat memberi kami waktu untuk berbicara."],
    ["Rute berdua", "Peta museum dan tiket bioskop memenuhi saku mantel kami."],
    ["Satu alamat", "Di apartemen kosong, kami membayangkan meja makan pertama kami."],
    ["Edisi pertama", "Di antara garis kota, hari ini kami menulis halaman baru."],
  ]),
  "timeZone": "Asia/Jakarta",
  "people": [
    {
      "name": "Anisa",
      "shortName": "Anisa",
      "role": "Mempelai perempuan",
      "portrait": gallery[1]
    },
    {
      "name": "Raka",
      "shortName": "Raka",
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
    "name": "Kebun Raya Bogor",
    "city": "Bogor",
    "address": "Jl. Ir. H. Juanda No. 13, Paledang, Bogor Tengah, Kota Bogor, Jawa Barat",
    "mapQuery": "Kebun Raya Bogor, Jl. Ir. H. Juanda No. 13, Paledang, Bogor Tengah, Kota Bogor, Jawa Barat"
  },
  "guest": {
    "name": "Tamu Undangan"
  },
  "cover": gallery[5],
  "galleryTitle": "Enam lembar kenangan",
  gallery,
  "quote": "Bersamamu, yang sederhana terasa cukup.",
  "closing": "Terima kasih telah menjadi bagian dari cerita kami.",
  music: { src: "", enabled: false, loop: true, title: "Instrumental kontemporer lembut", volumeControl: true },
  "guestbook": {
    "initialEntries": []
  },
  visible: allVisible, weddingGift: demoGift, rsvp: {...defaultRSVP,maxGuests:4},
};
