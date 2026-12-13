import { expect, test } from "@playwright/test";
import { demo } from "../../invitations/templates/the-javanese/demo";
import { invitationLinks } from "../../invitations/templates/the-javanese/sections";

test("Javanese navigation reflects optional chapters, gallery, form, notes and gift", () => {
  expect(invitationLinks(demo).map((item) => item.id)).toEqual([
    "pendopo",
    "mempelai",
    "kisah",
    "acara",
    "panduan",
    "galeri",
    "rsvp",
    "ucapan",
    "hadiah",
  ]);
  const minimal = {
    ...demo,
    gallery: [],
    people: [],
    loveStory: undefined,
    sharing: undefined,
    saveTheDate: undefined,
    dressCode: undefined,
    visible: { ...demo.visible, events: false, maps: false, weddingGift: false, rsvp: false },
  };
  expect(invitationLinks(minimal).map((item) => item.id)).toEqual(["pendopo", "ucapan"]);
  expect(
    invitationLinks({
      ...minimal,
      visible: { ...minimal.visible, guestbook: false, rsvp: true, maps: true },
    }).map((item) => item.id),
  ).toEqual(["pendopo", "acara", "rsvp"]);
});
