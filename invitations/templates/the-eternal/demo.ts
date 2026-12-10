import { demoExperience } from "../../shared/demoExperience";
import { demoGift } from "../../shared/demoGift";
import { allVisible, defaultRSVP, type InvitationData } from "../../types";

const image = (file: string, title: string) => ({
  src: `/images/templates/the-eternal/${file}.jpg`, title, alt: title,
});

export const demo: InvitationData = {
  weddingGift: demoGift,
  templateId: "the-eternal",
  metadata: {
    name: "The Eternal", category: "Pernikahan", subject: "Aditya & Sarah",
    intro: "Together with our families",
    story: "Dengan penuh kebahagiaan, kami mengundang Anda untuk menjadi bagian dari hari istimewa dalam perjalanan cinta kami.",
  },
  theme: { name: "Luxury Botanical", paper: "#F8F5EC", ink: "#263B32", accent: "#B99A69", displayFont: "Georgia, serif" },
  ...demoExperience("2028-12-09T08:00:00+07:00", [{name:"Sage",color:"#a8b49b"},{name:"Ivory",color:"#f8f5ec"}], image("couple", "Studi botani pasangan"), [
    ["Satu pot rosemary", "Kami berkenalan saat berteduh di kios bibit. Satu pot kecil pulang bersama kami."],
    ["Kebun hari Minggu", "Setiap tunas baru menjadi alasan untuk bertemu lagi."],
    ["Di bawah pohon zaitun", "Di bangku kebun, sebuah cincin menunggu di antara dua cangkir teh."],
    ["Musim yang baru", "Hari ini kami menanam sebuah janji, disaksikan orang-orang terkasih."],
  ]), timeZone: "Asia/Jakarta",
  people: [
    { name: "Aditya Pratama", shortName: "Aditya", role: "THE GROOM", parents: { father: "Bapak Arif Pratama", mother: "Ibu Ratna" }, portrait: image("groom", "Aditya Pratama") },
    { name: "Sarah Amelia", shortName: "Sarah", role: "THE BRIDE", parents: { father: "Bapak Hadi", mother: "Ibu Dewi" }, portrait: image("bride", "Sarah Amelia") },
  ],
  coupleImage: image("couple", "Aditya dan Sarah"),
  schedules: [
    { title: "Akad Nikah", caption: "01 · THE VOWS", time: "08.00 WIB" },
    { title: "Resepsi", caption: "02 · THE CELEBRATION", time: "11.00 WIB" },
  ],
  venue: { name: "Gedung Arsip Nasional", city: "Jakarta, Indonesia", address: "Jl. Gajah Mada No. 111, Jakarta Barat", mapQuery: "Gedung Arsip Nasional, Jl. Gajah Mada No. 111, Jakarta Barat" },
  guest: { name: "Tamu Undangan" },
  cover: image("cover", "Sampul koleksi botanical Aditya dan Sarah"),
  galleryTitle: "Moments of Us",
  gallery: [
    ["Olive", "Studi ranting olive berdaun panjang."], ["Eucalyptus", "Rangkaian daun eucalyptus bulat."],
    ["Wildflower", "Tiga tangkai bunga liar."], ["Garden Arch", "Lengkung taman dan sulur daun."],
    ["The Rings", "Sepasang cincin di antara ranting."], ["Wreath", "Lingkar dedaunan di atas kertas ivory."],
  ].map(([title, alt], i) => ({ src: `/images/templates/the-eternal/gallery-0${i+1}.webp`, title, alt })),
  quote: "And so together, they built a life they loved.",
  closing: "Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Anda berkenan hadir dan memberikan doa restu.",
  music: { src: "", enabled: false, loop: true, title: "Piano akustik romantis", volumeControl: true },
  rsvp: {...defaultRSVP,maxGuests:4},
  guestbook: { initialEntries: [
    { id: 1, name: "Keluarga Besar", message: "Semoga menjadi keluarga yang sakinah, mawaddah, warahmah.", attendance: "Hadir" },
    { id: 2, name: "Sahabat Terbaik", message: "Selamat menempuh hidup baru. Bahagia selalu untuk kalian!", attendance: "Hadir" },
  ] },
  visible: allVisible,
};
