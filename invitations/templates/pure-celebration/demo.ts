import { demoGift } from "../../shared/demoGift";
import { allVisible, defaultRSVP, type InvitationData } from "../../types";

export const demo: InvitationData = {
  weddingGift: demoGift,
  templateId: "pure-celebration",
  metadata: {
    name: "Pure Celebration",
    category: "Ulang Tahun",
    subject: "Alya, 21",
    intro: "Satu orbit baru. Semua warna favoritku.",
    story: "Untuk teman yang tahu lagu ulang tahunku, yang selalu mengambil potongan kue terakhir, dan yang baru hadir dalam cerita ini: ada satu kursi untukmu. Mari mulai usia dua puluh satu dengan meja penuh tawa."
  },
  theme: {
    name: "Prism Studio",
    paper: "#f4edf8",
    ink: "#40305f",
    accent: "#40305f",
    displayFont: "Trebuchet MS, Arial, sans-serif"
  },
  eventDate: "2027-04-10T15:00:00+07:00",
  timeZone: "Asia/Jakarta",
  people: [
    {
      name: "Alya, 21",
      shortName: "Alya, 21",
      role: "Ulang Tahun"
    }
  ],
  schedules: [
    {
      time: "15.00 WIB",
      title: "Studio dibuka"
    },
    {
      time: "16.30 WIB",
      title: "Potong kue & sesi musik"
    }
  ],
  venue: {
    name: "Selasar Sunaryo Art Space",
    city: "Bandung",
    address: "Bukit Pakar Timur, Bandung",
    mapQuery: "Selasar Sunaryo Art Space, Bukit Pakar Timur, Bandung"
  },
  guest: {
    name: "Tamu Undangan"
  },
  cover: {
    src: "/images/templates/pure-celebration/cover.svg",
    title: "Spektrum",
    alt: "Prisma kaca memecah cahaya menjadi pita warna."
  },
  gallery: [
    {
      src: "/images/templates/pure-celebration/gallery-1.svg",
      title: "Spektrum",
      alt: "Prisma kaca memecah cahaya menjadi pita warna."
    },
    {
      src: "/images/templates/pure-celebration/gallery-2.svg",
      title: "Lipatan",
      alt: "Bidang lavender terlipat seperti kertas."
    },
    {
      src: "/images/templates/pure-celebration/gallery-3.svg",
      title: "Kaleidoskop",
      alt: "Pecahan spektrum membentuk roda warna."
    }
  ],
  galleryTitle: "Buku warna Alya",
  quote: "Satu orbit baru. Semua warna favoritku.",
  closing: "Pulang bawa cerita, ya!",
  music: {
    src: "/music/pure-celebration.mp3",
    loop: true
  },
  guestbook: {
    initialEntries: []
  },
  rsvp: { ...defaultRSVP, attendanceOptions: ["Hadir", "Belum pasti", "Tidak hadir"] },
  visible: { ...allVisible, countdown: false, couple: false, music: false },
};
