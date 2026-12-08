import { demoGift } from "../../shared/demoGift";
import { allVisible, defaultRSVP, type InvitationData } from "../../types";

export const demo: InvitationData = {
  weddingGift: demoGift,
  templateId: "sacred-moment",
  metadata: {
    name: "Sacred Moment",
    category: "Aqiqah",
    subject: "Maryam Safiya",
    intro: "Sebuah nama, sebuah doa.",
    story: "Assalamu’alaikum. Dengan penuh syukur atas kelahiran putri kami, kami mengundang keluarga dan sahabat untuk hadir dalam aqiqah Maryam. Semoga setiap langkah kecilnya kelak senantiasa ditemani kebaikan."
  },
  theme: {
    name: "Courtyard of Light",
    paper: "#f6efdf",
    ink: "#245350",
    accent: "#6f512d",
    displayFont: "Georgia, serif"
  },
  eventDate: "2027-05-16T10:00:00+07:00",
  timeZone: "Asia/Jakarta",
  people: [
    {
      name: "Maryam Safiya",
      shortName: "Maryam Safiya",
      role: "Aqiqah"
    }
  ],
  schedules: [
    {
      time: "10.00 WIB",
      title: "Pembacaan doa"
    },
    {
      time: "11.00 WIB",
      title: "Ramah tamah keluarga"
    }
  ],
  venue: {
    name: "Pendopo keluarga",
    city: "Yogyakarta",
    address: "Kotagede, Yogyakarta",
    mapQuery: "Pendopo keluarga, Kotagede, Yogyakarta"
  },
  guest: {
    name: "Tamu Undangan"
  },
  cover: {
    src: "/images/templates/sacred-moment/cover.svg",
    title: "Pintu cahaya",
    alt: "Lengkung berlapis menghadap halaman keemasan."
  },
  gallery: [
    {
      src: "/images/templates/sacred-moment/gallery-1.svg",
      title: "Pintu cahaya",
      alt: "Lengkung berlapis menghadap halaman keemasan."
    },
    {
      src: "/images/templates/sacred-moment/gallery-2.svg",
      title: "Kisi serambi",
      alt: "Kisi geometris berulang dalam warna pirus."
    },
    {
      src: "/images/templates/sacred-moment/gallery-3.svg",
      title: "Halaman teduh",
      alt: "Tiga lengkung kecil menaungi kolam tenang."
    }
  ],
  galleryTitle: "Ruang untuk doa",
  quote: "Sebuah nama, sebuah doa.",
  closing: "Terima kasih atas doa untuk Maryam.",
  music: {
    src: "/music/sacred-moment.mp3",
    loop: true
  },
  guestbook: {
    initialEntries: []
  },
  rsvp: { ...defaultRSVP, attendanceOptions: ["Hadir", "Belum pasti", "Tidak hadir"] },
  visible: { ...allVisible, countdown: false, couple: false, music: false },
};
