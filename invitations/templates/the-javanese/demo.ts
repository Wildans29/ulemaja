import { demoExperience } from "../../shared/demoExperience";
import { allVisible, defaultRSVP, type InvitationData, type InvitationImage } from "../../types";

const art = (file: string, title: string, alt: string, objectPosition = "50% 50%"): InvitationImage => ({
  src: `/images/templates/the-javanese/${file}.webp`,
  title,
  alt,
  objectPosition,
});
const garden = art(
  "scenery/garden",
  "Pelataran",
  "Pendopo beratap joglo di antara dua payung dan kolam teratai.",
);
const bride = art("bride", "Laras", "Laras dengan paes, sanggul, dan untaian melati.");
const groom = art("groom", "Bagas", "Bagas mengenakan blangkon cokelat dan beskap hitam bersulam emas.");
const experience = demoExperience(
  "2028-08-19T09:00:00+07:00",
  [
    { name: "Perunggu", color: "#8b6d38" },
    { name: "Gading", color: "#f8f1e4" },
  ],
  garden,
  [
    ["Sore di pendopo", "Saat latihan karawitan usai, kami berbagi cerita di serambi."],
    ["Bertamu", "Secangkir teh hangat membuka perkenalan dengan kedua keluarga."],
    ["Lamaran keluarga", "Di ruang tengah, orang tua kami menyambut niat baik yang telah lama tumbuh."],
    ["Janji di pelataran", "Dengan restu keluarga, kami melangkah bersama di bawah atap joglo."],
  ],
);

export const demo: InvitationData = {
  templateId: "the-javanese",
  metadata: {
    name: "The Javanese",
    category: "Traditional Heritage",
    subject: "Laras & Bagas",
    intro: "Pawiwahan",
    story:
      "Dengan restu kedua keluarga, kami mengundang Bapak/Ibu/Saudara/i untuk menyaksikan janji pernikahan kami.",
  },
  theme: {
    name: "Puspa Kadaton — Signature Edition",
    paper: "#F5EBDD",
    ink: "#38271E",
    accent: "#B89450",
    displayFont: "KadatonSerif, Georgia, serif",
  },
  ...experience,
  loveStory: { ...experience.loveStory, title: "Kisah Cinta Kami" },
  timeZone: "Asia/Jakarta",
  people: [
    {
      name: "Laras Sekar Wening",
      shortName: "Laras",
      role: "Mempelai wanita",
      childLabel: "Putri",
      parents: { father: "Arif Wicaksono", mother: "Ratri Utami" },
      portrait: bride,
    },
    {
      name: "Bagas Adi Pranata",
      shortName: "Bagas",
      role: "Mempelai pria",
      childLabel: "Putra",
      parents: { father: "Joko Prasetyo", mother: "Sri Wulandari" },
      portrait: groom,
    },
  ],
  schedules: [
    {
      title: "Akad nikah",
      time: "09.00 WIB",
      caption: "Janji di pagi hari",
      start: "2028-08-19T09:00:00+07:00",
      end: "2028-08-19T10:00:00+07:00",
    },
    {
      title: "Resepsi",
      time: "11.00–14.00 WIB",
      caption: "Jamuan keluarga",
      start: "2028-08-19T11:00:00+07:00",
      end: "2028-08-19T14:00:00+07:00",
    },
  ],
  venue: {
    name: "Pendopo Taman Budaya Jawa Tengah",
    city: "Surakarta",
    address: "Jl. Ir. Sutami No. 57, Jebres, Surakarta, Jawa Tengah",
    mapQuery: "Taman Budaya Jawa Tengah Surakarta",
  },
  guest: { name: "Tamu Undangan" },
  cover: art(
    "cover",
    "Pagi di taman",
    "Lukisan cat air pendopo Jawa menghadap kolam teratai dengan latar pegunungan.",
    "50% 74%",
  ),
  coupleImage: art(
    "hero",
    "Di pendopo",
    "Bagas dan Laras berpandangan di bawah ukiran pendopo, mengenakan busana hitam bersulam emas.",
  ),
  galleryTitle: "Lembar Kenangan",
  gallery: [
    art("gallery/gallery-01", "Sepasang tatapan", "Laras dan Bagas saling menatap di depan kolam."),
    bride,
    groom,
    garden,
    art("botanical/branch-left", "Ranting berbunga", "Ranting dengan kuntum putih dan dedaunan hijau."),
    art("gallery/embroidery", "Sulaman emas", "Bros, kancing, dan sulaman emas pada beskap Bagas."),
    art("gallery/umbrella", "Payung pelataran", "Payung berhias rumbai di sisi pintu pendopo."),
    art("botanical/lotus", "Teratai", "Bunga teratai mekar di antara dedaunan lebar."),
  ],
  quote: "Seperti tiang-tiang pendopo, kita berdiri berdampingan agar selalu ada ruang untuk pulang.",
  closing: "Terima kasih atas kehadiran dan doa restu Bapak/Ibu/Saudara/i.",
  closingImage: garden,
  music: {
    src: "/music/javanese.mp3",
    title: "Serambi — Javanese Instrumental",
    enabled: true,
    loop: true,
    volumeControl: true,
  },
  weddingGift: {
    title: "Tanda Kasih",
    enabled: true,
    demo: true,
    bankTransfer: {
      enabled: true,
      accounts: [
        {
          id: "groom",
          label: "Mempelai pria",
          bankName: "BRI",
          accountNumber: "0000000001",
          accountHolder: "Bagas",
        },
        {
          id: "bride",
          label: "Mempelai wanita",
          bankName: "Mandiri",
          accountNumber: "0000000002",
          accountHolder: "Laras",
        },
      ],
    },
    physicalGift: {
      enabled: true,
      shippingAddresses: [
        {
          id: "groom",
          label: "Mempelai pria",
          recipientName: "Bagas",
          address: "Jl. Contoh Pria No. 00",
          city: "Surakarta",
          province: "Jawa Tengah",
        },
        {
          id: "bride",
          label: "Mempelai wanita",
          recipientName: "Laras",
          address: "Jl. Contoh Wanita No. 00",
          city: "Surakarta",
          province: "Jawa Tengah",
        },
      ],
    },
  },
  rsvp: { ...defaultRSVP, maxGuests: 4 },
  guestbook: { initialEntries: [] },
  visible: allVisible,
};
