"use client";
import { useRef, useState, type FormEvent, type ReactNode } from "react";
import type { InvitationData, Wish } from "../types";
import { acceptsGuests, readResponse } from "./rsvp";

export function useGuestbook(data: InvitationData) {
  const [entries, setEntries] = useState(data.guestbook.initialEntries);
  const nextId = useRef(Math.max(0, ...entries.map(wish => wish.id)) + 1);
  function add(entry: Omit<Wish, "id">) {
    const wish = { ...entry, id: nextId.current++ };
    setEntries(previous => [wish, ...previous]);
  }
  return { entries, add };
}

export function Guestbook({ entries, children }: { entries: Wish[]; children: (wish: Wish) => ReactNode }) {
  if (!entries.length) return <p>Halaman pertama masih kosong. Jadilah yang pertama menitipkan doa.</p>;
  return entries.map(children);
}

export function RSVPForm({ config, onEntry, className, children, onSuccess, onEdit, onInvalidEntry }: {
  config: InvitationData["rsvp"]; onEntry: (wish: Omit<Wish, "id">) => void;
  className: string; children: (count: ReactNode) => ReactNode; onSuccess: () => void; onEdit: () => void; onInvalidEntry?: () => void;
}) {
  const [attendance,setAttendance] = useState(config.attendanceOptions[0] ?? "");
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const response = readResponse(new FormData(form), config);
    if (response.error) {
      const field = form.elements.namedItem(response.error);
      if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement || field instanceof HTMLSelectElement) {
        field.setCustomValidity("Silakan isi dengan teks atau pilihan yang valid.");
        field.reportValidity();
      }
      onInvalidEntry?.();
      return;
    }
    onEntry(response.entry);
    form.reset();
    setAttendance(config.attendanceOptions[0] ?? "");
    onSuccess();
  }
  return <form className={className} onSubmit={submit} onChange={event => {
    if (event.target instanceof HTMLSelectElement && event.target.name === "attendance") setAttendance(event.target.value);
  }} onInput={event => {
    const field = event.target;
    if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement || field instanceof HTMLSelectElement) field.setCustomValidity("");
    onEdit();
  }}>{children(acceptsGuests(attendance) && config.maxGuests && config.maxGuests > 0 ? <label className="mb-4 grid gap-2">Jumlah tamu (opsional)
    <input type="number" inputMode="numeric" name="guestCount" min={1} max={config.maxGuests} step={1} className="min-h-11 border p-2"/>
  </label> : null)}</form>;
}
