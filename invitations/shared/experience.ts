import type { InvitationData } from "../types";

export function guestName(input: unknown) {
  if (typeof input !== "string") return "";
  const clean = input.slice(0, 512).normalize("NFC").replace(/[\p{Cc}\u202a-\u202e\u2066-\u2069]/gu, " ").replace(/\s+/gu, " ").trim();
  return Array.from(clean).slice(0, 80).join("").trim();
}

export function streamUrl(data: InvitationData) {
  if (!data.liveStreaming?.enabled) return null;
  try {
    const raw = data.liveStreaming.url.trim();
    if (!/^https:\/\//i.test(raw)) return null;
    const url = new URL(raw);
    return url.protocol === "https:" && !url.username && !url.password ? url.href : null;
  } catch { return null; }
}

export function calendarEvent(data: InvitationData) {
  const config = data.saveTheDate;
  if (!config?.enabled) return null;
  const startText = config.start ?? data.eventDate;
  const endText = config.end ?? data.eventEnd ?? "";
  // A local wall time without an offset would mean different instants on different devices.
  const offset = /(?:Z|[+-]\d{2}:\d{2})$/i;
  if (!offset.test(startText) || !offset.test(endText)) return null;
  const start = Date.parse(startText);
  const end = Date.parse(endText);
  if (!Number.isFinite(start) || !Number.isFinite(end) || end <= start) return null;
  return {
    start: new Date(start), end: new Date(end), title: config.title ?? `Pernikahan ${data.metadata.subject}`,
    location: config.location ?? `${data.venue.name}, ${data.venue.address}`,
    description: config.description ?? data.metadata.story,
  };
}

type CalendarEvent = NonNullable<ReturnType<typeof calendarEvent>>;
const timestamp = (date: Date) => date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");

export function googleCalendar(event: CalendarEvent, zone: string) {
  const query = new URLSearchParams({action:"TEMPLATE", text:event.title, dates:`${timestamp(event.start)}/${timestamp(event.end)}`, ctz:zone, location:event.location, details:event.description});
  return `https://calendar.google.com/calendar/render?${query}`;
}

function escapeText(text: string) {
  return text.replace(/\\/g,"\\\\").replace(/\r\n|\r|\n/g,"\\n").replace(/[,;]/g,"\\$&");
}

// Fold at 75 octets without splitting a UTF-8 code point (RFC 5545).
function foldLine(text: string) {
  const encoder = new TextEncoder();
  let line = "", length = 0;
  for (const character of text) {
    const bytes = encoder.encode(character).length;
    if (length + bytes > 75) { line += "\r\n "; length = 1; }
    line += character;
    length += bytes;
  }
  return line;
}

export function calendarFile(event: CalendarEvent, slug: string, created: Date) {
  return ["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//ULEMAJA//Invitation//ID","BEGIN:VEVENT",
    `UID:${escapeText(slug)}-${timestamp(event.start)}@ulemaja.id`,`DTSTAMP:${timestamp(created)}`,
    `DTSTART:${timestamp(event.start)}`,`DTEND:${timestamp(event.end)}`,`SUMMARY:${escapeText(event.title)}`,
    `LOCATION:${escapeText(event.location)}`,`DESCRIPTION:${escapeText(event.description)}`,
    "END:VEVENT","END:VCALENDAR",""].map(foldLine).join("\r\n");
}

export function guideVisible(data: InvitationData) {
  return Boolean(calendarEvent(data) || data.dressCode?.enabled || streamUrl(data) || data.sharing?.enabled);
}

export function experienceLinks(data: InvitationData) {
  return [
    {id:"kisah", label:"Kisah", show:!!data.loveStory?.enabled && data.loveStory.milestones.length > 0},
    {id:"panduan", label:"Panduan", show:guideVisible(data)},
  ];
}
