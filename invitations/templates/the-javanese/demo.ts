import { demoExperience } from "../../shared/demoExperience";
import { allVisible, defaultRSVP, type InvitationData } from "../../types";
import { demoGift } from "../../shared/demoGift";

const image = (file: string, title: string, alt: string) => ({
  src: `/images/templates/the-javanese/${file}.svg`, title, alt,
});

export const demo: InvitationData = {
  templateId: "the-javanese",
  metadata: {
    name: "The Javanese", category: "Traditional Heritage", subject: "Laras & Bagas",
    intro: "Pawiwahan", story: "Dari dua rumah dan dua keluarga, kami melangkah menuju satu pendopo. Dengan hangat kami mengundang Anda menjadi saksi janji kami.",
  },
  theme: { name: "Luxury Javanese Heritage", paper: "#F5EFE3", ink: "#171410", accent: "#B89450", displayFont: "Georgia, serif" },
  ...demoExperience("2028-08-19T09:00:00+07:00", [{name:"Bronze", color:"#8b6d38"}, {name:"Gading", color:"#f5efe3"}], image("couple", "Di pelataran", "Ilustrasi pasangan di depan pendopo."), [
    ["Sore di pendopo", "Saat latihan karawitan usai, kami berbagi cerita di serambi."],
    ["Bertamu", "Secangkir teh hangat membuka perkenalan dengan kedua keluarga."],
    ["Lamaran keluarga", "Di ruang tengah, orang tua kami menyambut niat baik yang telah lama tumbuh."],
    ["Janji di pelataran", "Dengan restu keluarga, kami melangkah bersama di bawah atap joglo."],
  ]), timeZone: "Asia/Jakarta",
  people: [
    { name: "Laras Sekar Wening", shortName: "Laras", role: "Mempelai perempuan", parents: { father: "Arif Wicaksono", mother: "Ratri Utami" }, portrait: image("bride", "Laras", "Ilustrasi mempelai bersanggul dengan untaian melati.") },
    { name: "Bagas Adi Pranata", shortName: "Bagas", role: "Mempelai laki-laki", parents: { father: "Joko Prasetyo", mother: "Sri Wulandari" }, portrait: image("groom", "Bagas", "Ilustrasi mempelai mengenakan blangkon dan beskap.") },
  ],
  schedules: [{ title: "Akad nikah", time: "09.00 WIB", caption: "Janji di pagi hari" }, { title: "Resepsi", time: "11.00–14.00 WIB", caption: "Jamuan keluarga" }],
  venue: { name: "Pendopo Taman Budaya Jawa Tengah", city: "Surakarta", address: "Jl. Ir. Sutami No. 57, Jebres, Surakarta, Jawa Tengah", mapQuery: "Taman Budaya Jawa Tengah Surakarta" },
  guest: { name: "Tamu Undangan" },
  cover: image("cover", "Pendopo", "Ilustrasi pendopo beratap joglo dengan cahaya keemasan."),
  coupleImage: image("couple", "Di pelataran", "Ilustrasi Laras dan Bagas di depan pendopo."),
  galleryTitle: "Lembar kenangan",
  gallery: [
    ...[
      ["Di pelataran", "Ilustrasi pasangan berdampingan di depan pendopo."],
      ["Laras", "Studi sanggul dan melati mempelai perempuan."],
      ["Bagas", "Studi blangkon dan beskap mempelai laki-laki."],
      ["Pelataran pendopo", "Garis atap joglo dan tiang pendopo di bawah bulan."],
      ["Garis gunungan", "Studi siluet gunungan dengan sulur emas."],
      ["Lembar kawung", "Empat elips kawung dalam studi tekstil berwarna perunggu."],
    ].map(([title, alt], i) => ({src: `/images/templates/the-javanese/gallery-0${i+1}.webp`, title, alt})),
  ],
  quote: "Seperti tiang-tiang pendopo, kita berdiri berdampingan agar selalu ada ruang untuk pulang.",
  closing: "Terima kasih atas kehadiran dan doa restu Anda. Sampai bertemu di pendopo.",
  music: { src: "", enabled: false, loop: true, title: "Gamelan instrumental lembut", volumeControl: true },
  weddingGift: demoGift, rsvp: {...defaultRSVP,maxGuests:4}, guestbook: { initialEntries: [] }, visible: allVisible,
};
