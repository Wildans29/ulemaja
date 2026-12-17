"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import type { InvitationData } from "../types";

function clamp01(value: number): number {
  return Number.isFinite(value) ? Math.max(0, Math.min(1, value)) : 0;
}

export function useInvitationMusic(music: InvitationData["music"]) {
  const pathname = usePathname();
  const audio = useRef<HTMLAudioElement>(null);
  const frame = useRef(0);
  const generation = useRef(0);
  const target = useRef(0.65);
  const fade = useRef(1);
  const [volume, setVolume] = useState(0.65);
  const [playing, setPlaying] = useState(false);
  const [notice, setNotice] = useState("");
  const cancel = useCallback(() => {
    generation.current++;
    cancelAnimationFrame(frame.current);
  }, []);
  useEffect(() => {
    try {
      const saved = localStorage.getItem("ulemaja:music-volume");
      if (saved !== null && Number.isFinite(Number(saved))) {
        target.current = clamp01(Number(saved));
        setVolume(target.current);
      }
    } catch {
      /* storage unavailable */
    }
  }, []);
  useEffect(() => {
    const el = audio.current;
    const stop = () => {
      cancel();
      if (el) {
        el.pause();
        try {
          el.currentTime = 0;
        } catch {
          /* metadata unavailable */
        }
      }
    };
    window.addEventListener("pagehide", stop);
    return () => {
      window.removeEventListener("pagehide", stop);
      stop();
    };
  }, [cancel, pathname, music.src, music.enabled]);
  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(""), 4000);
    return () => window.clearTimeout(timer);
  }, [notice]);
  const changeVolume = useCallback((value: number) => {
    target.current = clamp01(value);
    setVolume(target.current);
    if (audio.current) audio.current.volume = clamp01(target.current * fade.current);
    try {
      localStorage.setItem("ulemaja:music-volume", String(target.current));
    } catch {
      /* optional storage */
    }
  }, []);
  const play = useCallback(async () => {
    const el = audio.current;
    if (!el || !music.src || music.enabled === false || !el.paused) return;
    cancel();
    const token = generation.current;
    try {
      fade.current = 0;
      el.volume = 0;
      await el.play();
      if (token !== generation.current) {
        if (!el.isConnected) el.pause();
        return;
      }
      setNotice("");
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
        fade.current = 1;
        el.volume = target.current;
        return;
      }
      const start = performance.now();
      const tick = (now: number) => {
        if (token !== generation.current || el.paused) return;
        const progress = clamp01((now - start) / 2000);
        fade.current = progress;
        el.volume = clamp01(target.current * progress);
        if (progress < 1) frame.current = requestAnimationFrame(tick);
      };
      frame.current = requestAnimationFrame(tick);
    } catch {
      if (token === generation.current) {
        fade.current = 1;
        el.volume = clamp01(target.current);
        setNotice("Ketuk tombol musik untuk mencoba lagi.");
      }
    }
  }, [cancel, music.src, music.enabled]);
  const pause = useCallback(() => {
    const el = audio.current;
    if (!el) return;
    cancel();
    const token = generation.current;
    const start = performance.now();
    const initial = fade.current;
    const tick = (now: number) => {
      if (token !== generation.current) return;
      const p = clamp01((now - start) / 250);
      fade.current = initial * (1 - p);
      el.volume = clamp01(target.current * fade.current);
      if (p < 1 && !el.paused) frame.current = requestAnimationFrame(tick);
      else {
        el.pause();
        fade.current = 1;
        el.volume = clamp01(target.current);
      }
    };
    frame.current = requestAnimationFrame(tick);
  }, [cancel]);
  return { audio, playing, setPlaying, notice, setNotice, volume, changeVolume, play, pause, cancel };
}
