"use client";
import { useState } from "react";

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const focus = document.activeElement;
    const field = document.createElement("textarea");
    field.value = text;
    field.style.cssText = "position:fixed;top:0;left:0;opacity:0";
    document.body.append(field);
    try {
      field.select();
      return document.execCommand("copy");
    } catch {
      return false;
    } finally {
      field.remove();
      if (focus instanceof HTMLElement) focus.focus({ preventScroll: true });
    }
  }
}

export function CopyButton({ text, label, success }: { text: string; label: string; success: string }) {
  const [notice, setNotice] = useState("");
  return <div>
    <button type="button" onClick={async () => {
      setNotice("");
      setNotice(await copyText(text) ? success : "Tidak dapat menyalin. Pilih dan salin teks secara manual.");
    }}>{label}</button>
    <p role="status">{notice}</p>
  </div>;
}
