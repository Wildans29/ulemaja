import { allVisible, defaultRSVP, type InvitationData } from "../../types";

const base = "/images/templates/the-enchanted/";
const image = (file: string, title: string, alt: string) => ({ src: `${base}${file}.webp`, title, alt });
const gallery = [
  image(
    "gallery/gallery-01",
    "Di antara kita",
    "Adrian dan Elara saling menatap sambil menggenggam buket putih.",
  ),
  image("gallery/gallery-02", "Seikat bunga", "Elara membawa bunga putih di sisi Adrian."),
  image("gallery/gallery-03", "Di sisimu", "Elara bersandar di depan Adrian."),
  image("gallery/gallery-04", "Harapan", "Adrian berdiri di samping Elara yang duduk mengenakan gaun putih."),
  image("gallery/gallery-05", "Bersama", "Potret pasangan dengan gaun pengantin mengembang."),
  image("gallery/gallery-06", "Satu tatapan", "Keduanya saling tersenyum di bawah cahaya lembut."),
];
export const demo: InvitationData = {
  templateId: "the-enchanted",
  metadata: {
    name: "The Enchanted",
    category: "Pernikahan",
    subject: "Adrian & Elara",
    intro: "The Wedding of",
    story: "Dengan penuh syukur, kami mengundang Bapak/Ibu/Saudara/i untuk merayakan hari pernikahan kami.",
  },
  theme: {
    name: "A Fairytale Beneath the Moonlight",
    paper: "#F8F3E9",
    ink: "#24383D",
    accent: "#BE985D",
    displayFont: "EnchantedSerif, Georgia, serif",
  },
  timeZone: "Asia/Jakarta",
  eventDate: "2028-09-23T09:00:00+07:00",
  eventEnd: "2028-09-23T14:00:00+07:00",
  guest: { name: "Tamu Undangan" },
  personalization: { enabled: true },
  sharing: { enabled: true, includeGuest: true },
  people: [
    {
      role: "Mempelai Pria",
      name: "Adrian Mahendra",
      shortName: "Adrian",
      childLabel: "Putra",
      parents: { father: "Bapak Dimas Mahendra", mother: "Ibu Nadia Kusuma" },
      portrait: image("couple/groom", "Adrian", "Adrian mengenakan jas bermotif kotak dan dasi kupu-kupu."),
    },
    {
      role: "Mempelai Wanita",
      name: "Elara Amalia",
      shortName: "Elara",
      childLabel: "Putri",
      parents: { father: "Bapak Reza Pranata", mother: "Ibu Maya Kirana" },
      portrait: image("couple/bride", "Elara", "Elara tersenyum dalam balutan gaun renda putih."),
    },
  ],
  cover: image("cover", "Moonlit Lake", "Danau di tengah pegunungan dengan rusa bertanduk emas."),
  coupleImage: gallery[0],
  closingImage: gallery[5],
  gallery,
  galleryTitle: "Our Memories",
  quote: "Di antara ribuan jalan pulang, aku memilih jalan yang bisa kita lalui berdua.",
  schedules: [
    { title: "Akad Nikah", time: "09.00 – 10.00 WIB" },
    { title: "Resepsi", time: "11.00 – 14.00 WIB" },
  ],
  venue: {
    name: "The Green Forest Resort",
    city: "Bandung",
    address: "Jl. Sersan Bajuri No. 102, Cihideung, Parongpong, Bandung Barat, Jawa Barat",
    mapQuery: "The Green Forest Resort Bandung",
  },
  saveTheDate: { enabled: true },
  dressCode: {
    enabled: true,
    title: "Forest & Pearl",
    instructions: "Jika berkenan, kenakan salah satu warna dari palet berikut.",
    palette: [
      { name: "Sage", color: "#91A69B" },
      { name: "Champagne", color: "#DCC49B" },
      { name: "Teal", color: "#345E63" },
    ],
  },
  loveStory: {
    enabled: true,
    title: "Our Love Story",
    milestones: [
      {
        date: "2022-08-06",
        title: "Awal Pertemuan",
        description:
          "Hujan di tepi danau membuat kami berbagi tempat berteduh. Percakapan pertama berlangsung lebih lama dari hujan.",
      },
      {
        date: "2023-02-18",
        title: "Menjalin Kasih",
        description:
          "Sabtu pagi menjadi milik kami. Dua cangkir kopi, setangkai bunga, dan cerita yang tak pernah habis.",
      },
      {
        date: "2027-12-11",
        title: "Lamaran",
        description:
          "Di jalan setapak yang sama, Adrian membuka sebuah kotak kecil. Di antara pohon pinus, aku menjawab iya.",
      },
      {
        date: "2028-09-23",
        title: "Menuju Hari Bahagia",
        description: "Kali ini kami kembali bersama keluarga dan sahabat, untuk mengucap janji seumur hidup.",
      },
    ],
  },
  weddingGift: {
    enabled: true,
    demo: true,
    title: "Wedding Gift",
    description:
      "Doa Anda adalah hadiah terindah. Jika berkenan, Anda juga dapat mengirimkan tanda kasih melalui pilihan berikut.",
    bankTransfer: {
      enabled: true,
      accounts: [
        {
          id: "adrian",
          label: "Mempelai pria",
          bankName: "BCA",
          accountHolder: "Adrian Mahendra",
          accountNumber: "0000000001",
        },
        {
          id: "elara",
          label: "Mempelai wanita",
          bankName: "Mandiri",
          accountHolder: "Elara Amalia",
          accountNumber: "0000000002",
        },
      ],
    },
    physicalGift: {
      enabled: true,
      shippingAddresses: [
        {
          id: "adrian",
          label: "Mempelai pria",
          recipientName: "Adrian Mahendra",
          address: "Jl. Contoh Pinus No. 00",
          city: "Bandung",
          province: "Jawa Barat",
        },
        {
          id: "elara",
          label: "Mempelai wanita",
          recipientName: "Elara Amalia",
          address: "Jl. Contoh Magnolia No. 00",
          city: "Bandung",
          province: "Jawa Barat",
        },
      ],
    },
  },
  rsvp: { ...defaultRSVP, maxGuests: 5 },
  guestbook: { initialEntries: [] },
  music: {
    src: "/music/the-enchanted.mp3",
    title: "Moonlit Vows — ULEMAJA",
    volumeControl: true,
    enabled: true,
    loop: true,
  },
  closing:
    "Terima kasih telah menjadi bagian dari kisah kami. Semoga hangatnya hari ini selalu menyertai langkah Anda.",
  visible: allVisible,
};
