"use client";
import { useEffect, useState, type ReactNode } from "react";

type Remaining = { days: number; hours: number; minutes: number; seconds: number };
export function Countdown({ date, children }: { date: string; children?: (value: Remaining) => ReactNode }) {
  const [countdown, setCountdown] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    let timer: number;
    const updateCountdown = () => {
      const difference = Math.max(0, (Date.parse(date) || 0) - Date.now());

      setCountdown({
        days: Math.floor(difference / 86400000),
        hours: Math.floor((difference / 3600000) % 24),
        minutes: Math.floor((difference / 60000) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      });
      if (difference > 0) timer = window.setTimeout(updateCountdown, 1000);
    };

    updateCountdown();

    return () => window.clearTimeout(timer);
  }, [date]);
  return children ? children(countdown) : <p role="timer">{countdown.days} hari · {countdown.hours} jam · {countdown.minutes} menit · {countdown.seconds} detik</p>;
}
