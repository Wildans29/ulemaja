import type { InvitationData } from "../types";

export function acceptsGuests(attendance: string) {
  return attendance === "Hadir";
}

export function readResponse(fields: FormData, config: InvitationData["rsvp"]) {
  const text = (key: string) => String(fields.get(key) ?? "").trim();
  const name = text("name"), message = text("message"), attendance = text("attendance");
  const raw = text("guestCount");
  if (!name || name.length > config.maxName) return {error:"name"} as const;
  if (!message || message.length > config.maxMessage) return {error:"message"} as const;
  if (!config.attendanceOptions.includes(attendance)) return {error:"attendance"} as const;
  const guestCount = raw ? Number(raw) : undefined;
  if (guestCount !== undefined && (!acceptsGuests(attendance) || !/^\d+$/.test(raw) ||
      !Number.isSafeInteger(guestCount) || guestCount < 1 || guestCount > (config.maxGuests ?? 0))) {
    return {error:"guestCount"} as const;
  }
  return {entry:{name,message,attendance,guestCount}} as const;
}
