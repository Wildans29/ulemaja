import { demoExperience } from "../../shared/demoExperience";
import { allVisible, defaultRSVP, type InvitationData } from "../../types";

const gallery = [
  {
    src: "/images/templates/the-minimalist/gallery-01.jpg",
    title: "Bersama",
    alt: "Studi ilustrasi pasangan berdampingan, Monochrome Editorial.",
  },
  {
    src: "/images/templates/the-minimalist/gallery-02.jpg",
    title: "Potret Anisa",
    alt: "Studi ilustrasi siluet mempelai perempuan, Monochrome Editorial.",
  },
  {
    src: "/images/templates/the-minimalist/gallery-03.jpg",
    title: "Potret Raka",
    alt: "Studi ilustrasi siluet mempelai laki-laki, Monochrome Editorial.",
  },
  {
    src: "/images/templates/the-minimalist/gallery-04.jpg",
    title: "Ruang perayaan",
    alt: "Studi ilustrasi panorama tempat perayaan, Monochrome Editorial.",
  },
  {
    src: "/images/templates/the-minimalist/gallery-05.jpg",
    title: "Sepasang cincin",
    alt: "Studi ilustrasi dua cincin beririsan, Monochrome Editorial.",
  },
  {
    src: "/images/templates/the-minimalist/gallery-06.jpg",
    title: "Langkah berdua",
    alt: "Studi ilustrasi pasangan di kejauhan, Monochrome Editorial.",
  },
];

export const demo: InvitationData = {
  templateId: "the-minimalist",
  metadata: {
    name: "The Minimalist",
    category: "Pernikahan",
    subject: "Raka & Anisa",
    intro: "A Timeless Editorial",
    story: "Di antara riuhnya dunia, kami menemukan keindahan dalam hal-hal sederhana. Hari ini, kami memilih untuk melangkah bersama, menulis cerita yang akan kami kenang selamanya.",
  },

  theme: {
    name: "Monochrome Editorial",
    paper: "#F8F7F4",
    ink: "#171717",
    accent: "#D8D5CF",
    displayFont: "Georgia, 'Times New Roman', serif",
  },
  ...demoExperience(
    "2028-02-19T09:00:00+07:00",
    [
      { name: "Stone", color: "#d8d5cf" },
      { name: "Charcoal", color: "#333333" },
    ],
    gallery[0],
    [
      ["Di peron kota", "Kereta yang terlambat memberi kami waktu untuk berbicara."],
      ["Rute berdua", "Peta museum dan tiket bioskop memenuhi saku mantel kami."],
      ["Satu alamat", "Di apartemen kosong, kami membayangkan meja makan pertama kami."],
      ["Edisi pertama", "Di antara garis kota, hari ini kami menulis halaman baru."],
    ],
  ),
  timeZone: "Asia/Jakarta",
  people: [
    {
      name: "Anisa",
      shortName: "Anisa",
      role: "Mempelai perempuan",
      portrait: gallery[1],
    },
    {
      name: "Raka",
      shortName: "Raka",
      role: "Mempelai laki-laki",
      portrait: gallery[2],
    },
  ],
  coupleImage: gallery[0],
  schedules: [
    {
      title: "Upacara pernikahan",
      time: "09.00 WIB",
    },
    {
      title: "Jamuan keluarga",
      time: "11.00 WIB",
    },
  ],
  venue: {
    name: "Kebun Raya Bogor",
    city: "Bogor",
    address: "Jl. Ir. H. Juanda No. 13, Paledang, Bogor Tengah, Kota Bogor, Jawa Barat",
    mapQuery: "Kebun Raya Bogor, Jl. Ir. H. Juanda No. 13, Paledang, Bogor Tengah, Kota Bogor, Jawa Barat",
  },
  guest: {
    name: "Tamu Undangan",
  },
  cover: gallery[5],
  galleryTitle: "Enam bingkai, sejuta kenangan",
  gallery,
  quote: "Pada akhirnya, kebahagiaan adalah menemukan seseorang yang membuat hal sederhana terasa istimewa.",
  closing: "Terima kasih telah menjadi bagian dari halaman terindah dalam cerita kami.",
  music: { src: "/music/minimalist.mp3", enabled: true, loop: true, title: "Quiet Vows — ULEMAJA Demo", volumeControl: true },
  guestbook: {
    initialEntries: [],
  },
  visible: allVisible,
  weddingGift: {
    enabled: true,
    demo: true,
    bankTransfer: {
      enabled: true,
      accounts: [
        { id: "groom", label: "Mempelai pria", bankName: "BRI", accountNumber: "0000000001", accountHolder: "Raka" },
        { id: "bride", label: "Mempelai wanita", bankName: "Mandiri", accountNumber: "0000000002", accountHolder: "Anisa" },
      ],
    },
    physicalGift: {
      enabled: true,
      shippingAddresses: [
        { id: "groom", label: "Mempelai pria", recipientName: "Raka", address: "Jl. Contoh Pria No. 00", city: "Bogor", province: "Jawa Barat" },
        { id: "bride", label: "Mempelai wanita", recipientName: "Anisa", address: "Jl. Contoh Wanita No. 00", city: "Bogor", province: "Jawa Barat" },
      ],
    },
  },
  rsvp: { ...defaultRSVP, maxGuests: 4 },
};
