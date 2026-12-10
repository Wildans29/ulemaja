import { demoExperience } from "../../shared/demoExperience";
import { allVisible, defaultRSVP, type InvitationData } from "../../types";
import { demoGift } from "../../shared/demoGift";

const gallery = [
  {
    "src": "/images/templates/the-royale/gallery-01.webp",
    "title": "Bersama",
    "alt": "Studi ilustrasi pasangan berdampingan, Palais de Velours."
  },
  {
    "src": "/images/templates/the-royale/gallery-02.webp",
    "title": "Potret Elena",
    "alt": "Studi ilustrasi siluet mempelai perempuan, Palais de Velours."
  },
  {
    "src": "/images/templates/the-royale/gallery-03.webp",
    "title": "Potret Adrian",
    "alt": "Studi ilustrasi siluet mempelai laki-laki, Palais de Velours."
  },
  {
    "src": "/images/templates/the-royale/gallery-04.webp",
    "title": "Ruang perayaan",
    "alt": "Studi ilustrasi panorama tempat perayaan, Palais de Velours."
  },
  {
    "src": "/images/templates/the-royale/gallery-05.webp",
    "title": "Sepasang cincin",
    "alt": "Studi ilustrasi dua cincin beririsan, Palais de Velours."
  },
  {
    "src": "/images/templates/the-royale/gallery-06.webp",
    "title": "Langkah berdua",
    "alt": "Studi ilustrasi pasangan di kejauhan, Palais de Velours."
  }
];

export const demo: InvitationData = {
  "templateId": "the-royale",
  "metadata": {
    "name": "The Royale",
    "category": "Royal Classic",
    "subject": "Adrian & Elena",
    "intro": "Soirée untuk dua hati",
    "story": "Ketika cahaya memenuhi aula, satu kursi telah kami sisihkan untuk Anda. Mari rayakan awal perjalanan kami."
  },
  "theme": {
    "name": "Palais de Velours",
    "paper": "#F4E9D7",
    "ink": "#350F1C",
    "accent": "#BFA16C",
    "displayFont": "Georgia, serif"
  },
  ...demoExperience("2028-03-18T09:00:00+07:00", [{name:"Champagne", color:"#e3cda6"}, {name:"Wine", color:"#682a3c"}], gallery[0], [
    ["Nada pembuka", "Dua kursi bersebelahan di sebuah resital mempertemukan kami."],
    ["Sepucuk surat", "Surat bertinta biru menyusul setiap perjalanan kami yang berjauhan."],
    ["Di ambang aula", "Selepas konser, sebuah pertanyaan kecil mengubah arah hidup kami."],
    ["Jamuan keluarga", "Malam ini meja panjang terisi oleh mereka yang menyaksikan kisah kami."],
  ]),
  "timeZone": "Asia/Jakarta",
  "people": [
    {
      "name": "Elena",
      "shortName": "Elena",
      "role": "Mempelai perempuan",
      "portrait": gallery[1]
    },
    {
      "name": "Adrian",
      "shortName": "Adrian",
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
    "name": "Gedung Merdeka",
    "city": "Bandung",
    "address": "Jl. Asia Afrika No. 65, Braga, Sumur Bandung, Kota Bandung, Jawa Barat",
    "mapQuery": "Gedung Merdeka, Jl. Asia Afrika No. 65, Braga, Sumur Bandung, Kota Bandung, Jawa Barat"
  },
  "guest": {
    "name": "Tamu Undangan"
  },
  "cover": gallery[5],
  "galleryTitle": "Enam lembar kenangan",
  gallery,
  "quote": "Di tengah riuh pesta, aku selalu menemukan suaramu.",
  "closing": "Terima kasih telah menjadi bagian dari cerita kami.",
  music: { src: "", enabled: false, loop: true, title: "Instrumental orkestra elegan", volumeControl: true },
  "guestbook": {
    "initialEntries": []
  },
  visible: allVisible, weddingGift: demoGift, rsvp: {...defaultRSVP,maxGuests:4},
};
