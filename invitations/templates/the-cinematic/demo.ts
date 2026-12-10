import { demoExperience } from "../../shared/demoExperience";
import { allVisible, defaultRSVP, type InvitationData } from "../../types";
import { demoGift } from "../../shared/demoGift";

const gallery = [
  {
    "src": "/images/templates/the-cinematic/gallery-01.webp",
    "title": "Bersama",
    "alt": "Studi ilustrasi pasangan berdampingan, A Film in Six Stills."
  },
  {
    "src": "/images/templates/the-cinematic/gallery-02.webp",
    "title": "Potret Nara",
    "alt": "Studi ilustrasi siluet mempelai perempuan, A Film in Six Stills."
  },
  {
    "src": "/images/templates/the-cinematic/gallery-03.webp",
    "title": "Potret Dimas",
    "alt": "Studi ilustrasi siluet mempelai laki-laki, A Film in Six Stills."
  },
  {
    "src": "/images/templates/the-cinematic/gallery-04.webp",
    "title": "Ruang perayaan",
    "alt": "Studi ilustrasi panorama tempat perayaan, A Film in Six Stills."
  },
  {
    "src": "/images/templates/the-cinematic/gallery-05.webp",
    "title": "Sepasang cincin",
    "alt": "Studi ilustrasi dua cincin beririsan, A Film in Six Stills."
  },
  {
    "src": "/images/templates/the-cinematic/gallery-06.webp",
    "title": "Langkah berdua",
    "alt": "Studi ilustrasi pasangan di kejauhan, A Film in Six Stills."
  }
];

export const demo: InvitationData = {
  "templateId": "the-cinematic",
  "metadata": {
    "name": "The Cinematic",
    "category": "Cinematic Editorial",
    "subject": "Dimas & Nara",
    "intro": "Sebuah kisah dalam enam adegan",
    "story": "Banyak jalan membawa kami ke sini. Saat bab berikutnya dimulai, kami ingin Anda ikut berada di dalam cerita."
  },
  "theme": {
    "name": "A Film in Six Stills",
    "paper": "#101114",
    "ink": "#F0EDE7",
    "accent": "#A69B8B",
    "displayFont": "Georgia, serif"
  },
  ...demoExperience("2028-07-15T09:00:00+07:00", [{name:"Taupe", color:"#a69b8b"}, {name:"Silver", color:"#c8c5be"}], gallery[0], [
    ["Adegan pembuka", "Lampu bioskop baru padam ketika kami menyadari nomor kursi yang tertukar."],
    ["Jalan pulang", "Diskusi film berlanjut sampai halte terakhir dan menjadi kebiasaan."],
    ["Tanpa naskah", "Saat matahari turun di tepi pantai, tidak ada dialog yang perlu dihafal."],
    ["Babak berikutnya", "Kamera berhenti, tetapi cerita kami bersama keluarga baru dimulai."],
  ]),
  "timeZone": "Asia/Jakarta",
  "people": [
    {
      "name": "Nara",
      "shortName": "Nara",
      "role": "Mempelai perempuan",
      "portrait": gallery[1]
    },
    {
      "name": "Dimas",
      "shortName": "Dimas",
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
    "name": "Pantai Parangtritis",
    "city": "Bantul",
    "address": "Pantai Parangtritis, Desa Parangtritis, Kretek, Kabupaten Bantul, DI Yogyakarta",
    "mapQuery": "Pantai Parangtritis, Pantai Parangtritis, Desa Parangtritis, Kretek, Kabupaten Bantul, DI Yogyakarta"
  },
  "guest": {
    "name": "Tamu Undangan"
  },
  "cover": gallery[5],
  "galleryTitle": "Enam lembar kenangan",
  gallery,
  "quote": "Dari semua adegan, aku memilih tinggal di sisimu.",
  "closing": "Terima kasih telah menjadi bagian dari cerita kami.",
  music: { src: "", enabled: false, loop: true, title: "Instrumental sinematik ambient", volumeControl: true },
  "guestbook": {
    "initialEntries": []
  },
  visible: allVisible, weddingGift: demoGift, rsvp: {...defaultRSVP,maxGuests:4},
};
