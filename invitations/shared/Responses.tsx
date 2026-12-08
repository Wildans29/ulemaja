"use client";
import { useRef, useState, type FormEvent, type ReactNode } from "react";
import type { InvitationData, Wish } from "../types";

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
  return entries.map(children);
}

export function RSVPForm({ config, onEntry, className, children, onSuccess, onEdit, onInvalidEntry }: {
  config: InvitationData["rsvp"]; onEntry: (wish: Omit<Wish, "id">) => void;
  className: string; children: ReactNode; onSuccess: () => void; onEdit: () => void; onInvalidEntry?: () => void;
}) {
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    const name = String(fields.get("name") ?? "").trim();
    const message = String(fields.get("message") ?? "").trim();
    const attendance = String(fields.get("attendance") ?? "");
    const invalid = !name || name.length > config.maxName ? "name" :
      !message || message.length > config.maxMessage ? "message" :
      !config.attendanceOptions.includes(attendance) ? "attendance" : undefined;
    if (invalid) {
      const field = form.elements.namedItem(invalid);
      if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement || field instanceof HTMLSelectElement) {
        field.setCustomValidity("Silakan isi dengan teks atau pilihan yang valid.");
        field.reportValidity();
      }
      onInvalidEntry?.();
      return;
    }
    onEntry({ name, message, attendance });
    form.reset();
    onSuccess();
  }
  return <form className={className} onSubmit={submit} onInput={event => {
    const field = event.target;
    if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement || field instanceof HTMLSelectElement) field.setCustomValidity("");
    onEdit();
  }}>{children}</form>;
}
