import type { InvitationData } from "../types";

type Chapter = readonly [title:string, description:string];

/** Only the catalog demos use this four-chapter series. Customer stories can have any length. */
export function demoExperience(eventDate: string, palette: NonNullable<InvitationData["dressCode"]>["palette"], image: InvitationData["cover"], chapters: readonly [Chapter,Chapter,Chapter,Chapter]) {
  return {
    eventDate, eventEnd: new Date(Date.parse(eventDate) + 5 * 3600000).toISOString(),
    personalization: {enabled:true}, sharing:{enabled:true, includeGuest:true},
    saveTheDate:{enabled:true},
    dressCode:{enabled:true, title:"Palet busana", instructions:"Jika berkenan, pilih sentuhan warna berikut. Kenyamanan Anda tetap yang utama.", palette},
    liveStreaming:{enabled:false, title:"Siaran pernikahan", platform:"", description:"", schedule:eventDate, url:""},
    loveStory:{enabled:true, title:"Perjalanan kami", milestones:chapters.map(([title,description],i)=>({
      title,description,date:["2022-06-18","2023-03-04","2026-09-12",eventDate.slice(0,10)][i],
      ...(i===2 ? {image} : {}),
    }))},
  } satisfies Partial<InvitationData>;
}
