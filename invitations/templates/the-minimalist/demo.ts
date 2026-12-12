import { demoExperience } from "../../shared/demoExperience";
import { allVisible, defaultRSVP, type InvitationData, type InvitationImage } from "../../types";

function photo(file: string, title: string, alt: string, objectPosition = "50% 18%"): InvitationImage {
  return { src: `/images/templates/the-minimalist/${file}.jpg`, title, alt, objectPosition };
}

const hero = photo(
  "hero",
  "Tawa berdua",
  "Pengantin wanita tertawa menghadap pasangannya yang mengenakan jas bermotif kotak.",
);
// Ganti dengan photo("bride", ...) dan photo("groom", ...) setelah potret individual tersedia.
const bride = {
  ...hero,
  title: "Potret mempelai wanita",
  alt: "Pengantin wanita tersenyum dengan tangan di dekat bibir.",
  objectPosition: "81% 50%",
};
const groom = {
  ...hero,
  title: "Potret mempelai pria",
  alt: "Pengantin pria berjas kotak-kotak tersenyum ke arah kanan.",
  objectPosition: "9% 50%",
};

const gallery = [
  photo(
    "gallery-01",
    "Saling menatap",
    "Kedua pengantin saling menatap, dengan buket bunga di antara mereka.",
    "50% 11%",
  ),
  photo(
    "gallery-02",
    "Dalam rangkulan",
    "Pengantin pria merangkul bahu pasangannya yang membawa buket putih.",
  ),
  photo(
    "gallery-03",
    "Bersandar",
    "Pengantin bergaun satin bersandar pada pasangannya yang berjas terang.",
    "50% 0%",
  ),
  photo(
    "gallery-04",
    "Di antara bayang",
    "Pasangan berpelukan di latar gelap, dengan ekor gaun menjuntai ke lantai.",
    "50% 12%",
  ),
  photo(
    "gallery-05",
    "Sentuhan lembut",
    "Pengantin wanita menyentuh pipi pasangannya sambil memegang bunga.",
    "50% 6%",
  ),
  photo(
    "gallery-06",
    "Hamparan putih",
    "Pengantin wanita duduk di depan pasangannya dengan gaun putih mengembang di lantai.",
  ),
];

export const demo: InvitationData = {
  templateId: "the-minimalist",
  metadata: {
    name: "The Minimalist",
    category: "Pernikahan",
    subject: "Raka & Anisa",
    intro: "A Timeless Editorial",
    story:
      "Di antara riuhnya dunia, kami menemukan keindahan dalam hal-hal sederhana. Hari ini, kami memilih untuk melangkah bersama, menulis cerita yang akan kami kenang selamanya.",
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
      role: "Mempelai wanita",
      portrait: bride,
    },
    {
      name: "Raka",
      shortName: "Raka",
      role: "Mempelai pria",
      portrait: groom,
    },
  ],
  coupleImage: hero,
  schedules: [
    {
      title: "Upacara pernikahan",
      time: "09.00 WIB",
    },
    {
      title: "Resepsi keluarga",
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
  cover: photo(
    "cover",
    "Kecupan di dahi",
    "Pengantin pria berjas terang mengecup dahi pasangannya yang bergaun putih.",
    "50% 9%",
  ),
  closingImage: photo(
    "closing",
    "Potret berdua",
    "Pengantin pria berjas gelap berdiri di samping pasangannya yang duduk membawa buket.",
    "50% 19%",
  ),
  closingQuote: "Bersamamu, hal-hal kecil terasa seperti pulang.",
  galleryTitle: "Enam bingkai, sejuta kenangan",
  gallery,
  quote: "Pada akhirnya, kebahagiaan adalah menemukan seseorang yang membuat hal sederhana terasa istimewa.",
  closing: "Terima kasih telah menjadi bagian dari halaman terindah dalam cerita kami.",
  music: {
    src: "/music/minimalist.mp3",
    enabled: true,
    loop: true,
    title: "Quiet Vows — ULEMAJA Demo",
    volumeControl: true,
  },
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
        {
          id: "groom",
          label: "Mempelai pria",
          bankName: "BRI",
          accountNumber: "0000000001",
          accountHolder: "Raka",
        },
        {
          id: "bride",
          label: "Mempelai wanita",
          bankName: "Mandiri",
          accountNumber: "0000000002",
          accountHolder: "Anisa",
        },
      ],
    },
    physicalGift: {
      enabled: true,
      shippingAddresses: [
        {
          id: "groom",
          label: "Mempelai pria",
          recipientName: "Raka",
          address: "Jl. Contoh Pria No. 00",
          city: "Bogor",
          province: "Jawa Barat",
        },
        {
          id: "bride",
          label: "Mempelai wanita",
          recipientName: "Anisa",
          address: "Jl. Contoh Wanita No. 00",
          city: "Bogor",
          province: "Jawa Barat",
        },
      ],
    },
  },
  rsvp: { ...defaultRSVP, maxGuests: 4 },
};
