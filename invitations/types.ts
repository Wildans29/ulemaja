export interface InvitationImage {
  src: string;
  alt: string;
  title: string;
}

export interface Person {
  name: string;
  shortName: string;
  role: string;
  parents?: { father: string; mother: string };
  portrait?: InvitationImage;
}

export interface Schedule {
  title: string;
  time: string;
  caption?: string;
}

export interface Wish {
  id: number;
  name: string;
  message: string;
  attendance: string;
}

export interface BankGiftAccount {
  id: string;
  bankName: string;
  accountNumber: string;
  accountHolder: string;
  bankLogo?: string;
  label?: string;
}

export interface PhysicalGiftAddress {
  recipientName: string;
  address: string;
  district?: string;
  city?: string;
  province?: string;
  postalCode?: string;
  phone?: string;
  notes?: string;
}

export interface WeddingGiftConfig {
  enabled: boolean;
  demo?: boolean;
  title?: string;
  description?: string;
  bankTransfer: { enabled: boolean; accounts: BankGiftAccount[] };
  physicalGift: { enabled: boolean; shippingAddress?: PhysicalGiftAddress };
}

export const sections = [
  "cover", "navigation", "hero", "quote", "couple", "countdown", "events",
  "maps", "gallery", "rsvp", "weddingGift", "guestbook", "closing", "branding", "music",
] as const;
export type Feature = typeof sections[number];
export const allVisible: Record<Feature, boolean> = {
  cover: true, navigation: true, hero: true, quote: true, couple: true, countdown: true, weddingGift: true,
  events: true, maps: true, gallery: true, rsvp: true, guestbook: true, closing: true, branding: true, music: true,
};

export interface InvitationData {
  templateId: string;
  metadata: { name: string; category: string; subject: string; intro: string; story: string };
  theme: { name: string; paper: string; ink: string; accent: string; displayFont: string };
  eventDate: string; // ISO 8601 with explicit UTC offset
  timeZone: string; // IANA zone for display
  people: Person[];
  coupleImage?: InvitationImage;
  schedules: Schedule[];
  venue: { name: string; city: string; address: string; mapQuery: string };
  guest: { name: string };
  cover: InvitationImage;
  gallery: InvitationImage[];
  galleryTitle: string;
  quote: string;
  closing: string;
  music: { src: string; loop: boolean };
  rsvp: { attendanceOptions: string[]; maxName: number; maxMessage: number };
  guestbook: { initialEntries: Wish[] };
  weddingGift?: WeddingGiftConfig;
  visible: Record<Exclude<Feature, "weddingGift">, boolean> & { weddingGift?: boolean };
}

export const defaultRSVP = { attendanceOptions: ["Hadir", "Tidak hadir", "Masih ragu"], maxName: 60, maxMessage: 500 };

export function dateLabel(data: InvitationData, numeric = false) {
  const date = new Date(data.eventDate);
  if (!Number.isFinite(date.getTime())) return "Tanggal akan diumumkan";
  return date.toLocaleDateString("id-ID", {
    timeZone: data.timeZone,
    ...(numeric ? { day: "2-digit", month: "2-digit", year: "numeric" } : { dateStyle: "full" }),
  });
}
