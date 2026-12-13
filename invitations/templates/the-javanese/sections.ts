import type { InvitationData } from "../../types";
import { experienceLinks } from "../../shared/experience";
import { giftMethods } from "../../shared/gift";

export function invitationLinks(data: InvitationData) {
  const v = data.visible;
  const [story, guide] = experienceLinks(data);
  return [
    { id: "pendopo", label: "Beranda", show: v.hero },
    { id: "mempelai", label: "Mempelai", show: v.couple && data.people.length },
    { ...story, label: "Kisah cinta" },
    { id: "acara", label: "Acara", show: v.events || v.maps },
    { ...guide, label: "Panduan tamu" },
    { id: "galeri", label: "Galeri", show: v.gallery && data.gallery.length },
    { id: "rsvp", label: "RSVP", show: v.rsvp },
    { id: "ucapan", label: "Ucapan", show: v.guestbook },
    { id: "hadiah", label: "Hadiah", show: !!giftMethods(data) },
  ].filter((item) => item.show);
}
