import { demoGift } from "../../shared/demoGift";
import { allVisible, defaultRSVP, type InvitationData } from "../../types";

export const demo: InvitationData = {
  weddingGift: demoGift,
  templateId: "little-prince",
  metadata: {
    name: "Little Prince",
    category: "Khitanan",
    subject: "Arka Rayyan",
    intro: "Langkah kecil seorang penjelajah.",
    story: "Arka senang menggambar peta bintang dan menamai planet khayalannya sendiri. Kali ini, satu titik baru hadir di petanya. Kami mengundang Anda untuk merayakan khitanan Arka dan menitipkan doa bagi perjalanan tumbuhnya."
  },
  theme: {
    name: "Celestial Atlas",
    paper: "#eef1f7",
    ink: "#22385b",
    accent: "#c2d9ef",
    displayFont: "Georgia, serif"
  },
  eventDate: "2027-06-27T09:30:00+07:00",
  timeZone: "Asia/Jakarta",
  people: [
    {
      name: "Arka Rayyan",
      shortName: "Arka Rayyan",
      role: "Khitanan"
    }
  ],
  schedules: [
    {
      time: "09.30 WIB",
      title: "Syukuran & doa"
    },
    {
      time: "10.30 WIB",
      title: "Jamuan penjelajah kecil"
    }
  ],
  venue: {
    name: "Aula keluarga",
    city: "Jakarta",
    address: "Cikini, Jakarta Pusat",
    mapQuery: "Aula keluarga, Cikini, Jakarta Pusat"
  },
  guest: {
    name: "Tamu Undangan"
  },
  cover: {
    src: "/images/templates/little-prince/cover.svg",
    title: "Planet Arka",
    alt: "Planet bercincin di tengah atlas bintang."
  },
  gallery: [
    {
      src: "/images/templates/little-prince/gallery-1.svg",
      title: "Planet Arka",
      alt: "Planet bercincin di tengah atlas bintang."
    },
    {
      src: "/images/templates/little-prince/gallery-2.svg",
      title: "Jalur komet",
      alt: "Sebuah komet melintas di antara garis orbit."
    },
    {
      src: "/images/templates/little-prince/gallery-3.svg",
      title: "Peta rasi",
      alt: "Titik bintang terhubung menjadi rasi baru."
    }
  ],
  galleryTitle: "Atlas kecil Arka",
  quote: "Langkah kecil seorang penjelajah.",
  closing: "Sampai jumpa di orbit berikutnya.",
  music: {
    src: "/music/little-prince.mp3",
    loop: true
  },
  guestbook: {
    initialEntries: []
  },
  rsvp: { ...defaultRSVP, attendanceOptions: ["Hadir", "Belum pasti", "Tidak hadir"] },
  visible: { ...allVisible, countdown: false, couple: false, music: false },
};
