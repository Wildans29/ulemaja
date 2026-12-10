"use client";
import { useEffect, useState, type ReactNode } from "react";

type Remaining = { days: number; hours: number; minutes: number; seconds: number };
const zero: Remaining = { days: 0, hours: 0, minutes: 0, seconds: 0 };
export function Countdown({date, end, timeZone = "Asia/Jakarta", children}: {
  date: string; end?: string; timeZone?: string; children?: (value: Remaining) => ReactNode;
}) {
  const [remaining, setRemaining] = useState(zero);
  const [status, setStatus] = useState("");
  useEffect(() => {
    const start = Date.parse(date);
    const finish = end ? Date.parse(end) : start;
    const localDay = new Intl.DateTimeFormat("id-ID", { timeZone, dateStyle: "short" });
    let timer: number;
    function update() {
      if (!Number.isFinite(start)) { setStatus("Tanggal belum ditentukan."); setRemaining(zero); return; }
      const now = Date.now();
      const seconds = Math.max(0, Math.ceil((start - now) / 1000));
      setRemaining({ days: Math.floor(seconds / 86400), hours: Math.floor(seconds / 3600) % 24,
        minutes: Math.floor(seconds / 60) % 60, seconds: seconds % 60 });
      if (seconds > 0) {
        setStatus(localDay.format(now) === localDay.format(start) ? "Hari pernikahan telah tiba." : "");
        timer = window.setTimeout(update, (start - now) % 1000 || 1000);
      } else if (now < finish) {
        setStatus("Hari pernikahan · Acara sedang berlangsung.");
        timer = window.setTimeout(update, Math.min(finish - now, 2147483647));
      } else { setStatus("Acara telah selesai."); }
    }
    update();
    return () => window.clearTimeout(timer);
  }, [date,end,timeZone]);
  return <>{children ? children(remaining) : <p role="timer">{remaining.days} hari · {remaining.hours} jam · {remaining.minutes} menit · {remaining.seconds} detik</p>}
    {status && <p role="status" className="py-3 text-center text-sm">{status}</p>}</>;
}
