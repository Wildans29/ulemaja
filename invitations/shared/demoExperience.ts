import type { InvitationData } from "../types";

/** Shared fictional content defaults; each demo owns its date, imagery and palette. */
export function demoExperience(eventDate: string, palette: NonNullable<InvitationData["dressCode"]>["palette"], image: InvitationData["cover"]) {
  return {
    eventDate, eventEnd: new Date(Date.parse(eventDate) + 5 * 3600000).toISOString(),
    personalization: {enabled:true}, sharing:{enabled:true, includeGuest:true},
    saveTheDate:{enabled:true},
    dressCode:{enabled:true, title:"Palet busana", instructions:"Jika berkenan, pilih sentuhan warna berikut. Kenyamanan Anda tetap yang utama.", palette},
    liveStreaming:{enabled:false, title:"Siaran pernikahan", platform:"", description:"", schedule:eventDate, url:""},
    loveStory:{enabled:true, title:"Perjalanan kami", milestones:[
      {date:"2022-06-18", title:"Pertemuan pertama", description:"Percakapan singkat selepas acara teman berubah menjadi undangan untuk bertemu kembali."},
      {date:"2023-03-04", title:"Melangkah bersama", description:"Kami mulai menyisihkan hari Minggu untuk berjalan kaki, bercerita, dan mengenal keluarga masing-masing."},
      {date:"2026-09-12", title:"Lamaran", description:"Di hadapan keluarga, kami sepakat untuk membangun rumah dan masa depan bersama.", image},
      {date:eventDate.slice(0,10), title:"Hari pernikahan", description:"Kini kami mengundang Anda menjadi bagian dari hari yang telah lama kami nantikan."},
    ]},
  } satisfies Partial<InvitationData>;
}
