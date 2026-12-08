import { demoGift } from "../../shared/demoGift";
import { allVisible, defaultRSVP, type InvitationData } from "../../types";

export const demo: InvitationData = {
  weddingGift: demoGift,
  templateId: "golden-hour",
  metadata: {
    name: "Golden Hour",
    category: "Pernikahan",
    subject: "Dimas & Putri",
    intro: "Satu senja yang ingin kami simpan.",
    story: "Ada kebiasaan kecil yang tidak pernah kami lewatkan: berhenti sebentar saat langit mulai jingga. Pada senja ini, kami ingin Anda ikut duduk di barisan terdepan ketika cerita baru kami dimulai."
  },
  theme: {
    name: "Solar Cinema",
    paper: "#f4e5d3",
    ink: "#492e34",
    accent: "#ffbf81",
    displayFont: "Georgia, serif"
  },
  eventDate: "2027-03-13T16:00:00+08:00",
  timeZone: "Asia/Makassar",
  people: [
    {
      name: "Dimas",
      shortName: "Dimas",
      role: "Pernikahan"
    },
    {
      name: "Putri",
      shortName: "Putri",
      role: "Pernikahan"
    }
  ],
  schedules: [
    {
      time: "16.00 WITA",
      title: "Janji pernikahan"
    },
    {
      time: "18.00 WITA",
      title: "Santap malam di tepi laut"
    }
  ],
  venue: {
    name: "Taman Bhagawan",
    city: "Bali",
    address: "Jl. Pratama, Tanjung Benoa, Bali",
    mapQuery: "Taman Bhagawan, Jl. Pratama, Tanjung Benoa, Bali"
  },
  guest: {
    name: "Tamu Undangan"
  },
  cover: {
    src: "/images/templates/golden-hour/cover.svg",
    title: "Sebelum senja",
    alt: "Cakram matahari tembaga di atas bukit gelap."
  },
  gallery: [
    {
      src: "/images/templates/golden-hour/gallery-1.svg",
      title: "Sebelum senja",
      alt: "Cakram matahari tembaga di atas bukit gelap."
    },
    {
      src: "/images/templates/golden-hour/gallery-2.svg",
      title: "Garis pasang",
      alt: "Pantulan cahaya terbentang di permukaan air."
    },
    {
      src: "/images/templates/golden-hour/gallery-3.svg",
      title: "Cahaya terakhir",
      alt: "Bulan sabit muncul di balik perbukitan."
    }
  ],
  galleryTitle: "Tiga bingkai senja",
  quote: "Satu senja yang ingin kami simpan.",
  closing: "Terima kasih telah menjadi saksi.",
  music: {
    src: "/music/golden-hour.mp3",
    loop: true
  },
  guestbook: {
    initialEntries: []
  },
  rsvp: { ...defaultRSVP, attendanceOptions: ["Hadir", "Belum pasti", "Tidak hadir"] },
  visible: { ...allVisible, countdown: false, couple: false, music: false },
};
