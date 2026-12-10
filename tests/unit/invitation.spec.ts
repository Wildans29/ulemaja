import { test, expect } from "@playwright/test";
import { demo } from "../../invitations/templates/the-eternal/demo";
import { calendarEvent, calendarFile, experienceLinks, googleCalendar, guestName, streamUrl } from "../../invitations/shared/experience";
import { giftMethods } from "../../invitations/shared/gift";
import { dateLabel } from "../../invitations/types";
import { readResponse } from "../../invitations/shared/rsvp";

test("optional guest count only belongs to affirmative attendance", () => {
  const fields = new FormData();
  for (const [k,v] of Object.entries({name:" Tamu ",message:" Selamat ",attendance:"Hadir",guestCount:"2"})) fields.set(k,v);
  expect(readResponse(fields,demo.rsvp).entry?.guestCount).toBe(2);
  for (const invalid of ["0","-1","1.5","abc","99999"]) {
    fields.set("guestCount",invalid);
    expect(readResponse(fields,demo.rsvp).error).toBe("guestCount");
  }
  fields.set("guestCount","1"); fields.set("attendance","Tidak hadir");
  expect(readResponse(fields,demo.rsvp).error).toBe("guestCount");
  fields.delete("guestCount");
  expect(readResponse(fields,demo.rsvp).entry).toMatchObject({name:"Tamu",message:"Selamat",attendance:"Tidak hadir"});
  for (const name of ["  ","A".repeat(demo.rsvp.maxName+1)]) {
    fields.set("name",name);
    expect(readResponse(fields,demo.rsvp).error).toBe("name");
  }
});

test("recipient normalization is bounded and unambiguous", () => {
  for (const value of ["", undefined, ["A","B"]]) expect(guestName(value)).toBe("");
  expect(guestName(" Ibu\nSari ")).toBe("Ibu Sari");
  expect(guestName("🌿".repeat(100))).toBe("🌿".repeat(80));
});

test("calendar formats share UTC instants and fold UTF-8 safely", () => {
  const event = calendarEvent({...demo, saveTheDate:{enabled:true,title:"Cincin, 🌿".repeat(20)}})!;
  const dates = new URL(googleCalendar(event,demo.timeZone)).searchParams.get("dates")!.split("/");
  const file = calendarFile(event,demo.templateId,new Date(0));
  expect(file).toContain(`DTSTART:${dates[0]}\r\nDTEND:${dates[1]}`);
  expect(file.split("\r\n").every(line => Buffer.byteLength(line) <= 75)).toBe(true);
  expect(file.replaceAll("\r\n ","")).toContain("Cincin\\, 🌿".repeat(20));
  expect(calendarEvent({...demo,eventEnd:demo.eventDate})).toBeNull();
  expect(calendarEvent({...demo,eventDate:"2028-01-01T10:00"})).toBeNull();
  expect(dateLabel({...demo,eventDate:"invalid"})).toBe("Tanggal akan diumumkan");
});

test("navigation and gift methods follow usable configuration", () => {
  const hidden = {...demo, loveStory:undefined, sharing:undefined, dressCode:undefined, saveTheDate:undefined};
  expect(experienceLinks(hidden).every(link=>!link.show)).toBe(true);
  expect(giftMethods({...demo,visible:{...demo.visible,weddingGift:false}})).toBeNull();
  expect(giftMethods(demo)?.accounts.length).toBeGreaterThan(0);
  const liveStreaming = {...demo.liveStreaming!,enabled:true};
  for (const url of ["", "http://example.org/", "https://user@example.org/"]) {
    expect(streamUrl({...demo,liveStreaming:{...liveStreaming,url}})).toBeNull();
  }
  expect(streamUrl({...demo,liveStreaming:{...liveStreaming,url:"https://example.org/live"}})).toBe("https://example.org/live");
});
