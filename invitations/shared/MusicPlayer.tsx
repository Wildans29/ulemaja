"use client";
import { useState, useRef } from "react";
import type { InvitationData } from "../types";

export function MusicPlayer({ music }: { music: InvitationData["music"] }) {
  const [musicNotice, setMusicNotice] = useState("");
  const [musicPlaying, setMusicPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const toggleMusic = async () => {
    const audio = audioRef.current;

    if (!audio || !music.src) {
      setMusicNotice("Musik belum tersedia. Undangan tetap dapat dinikmati tanpa musik.");
      return;
    }

    if (musicPlaying) {
      audio.pause();
      setMusicPlaying(false);
      return;
    }

    try {
      await audio.play();
      setMusicPlaying(true);
      setMusicNotice("");
    } catch {
      setMusicPlaying(false);
      setMusicNotice("Musik belum tersedia. Undangan tetap dapat dinikmati tanpa musik.");
    }
  };
  return <>
      <audio ref={audioRef} src={music.src || undefined} loop={music.loop} preload="none" onPause={() => setMusicPlaying(false)} onPlay={() => setMusicPlaying(true)} />
    <button
      type="button"
      onClick={toggleMusic}
      aria-pressed={musicPlaying}
      aria-label={musicPlaying ? "Matikan musik" : "Putar musik"}
      className="fixed bottom-6 right-5 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-[#C6AD7C] bg-[#263B32] text-xl text-[#D9C49A] shadow-xl transition hover:scale-110"
    >
      <span className={musicPlaying ? "animate-spin" : ""}>♫</span>
    </button>

    {musicNotice && <div role="status" className="eternal-music-note fixed right-4 bottom-20 z-50 max-w-72 border bg-white p-4 text-sm text-black">
      {musicNotice} <button type="button" onClick={() => setMusicNotice("")} aria-label="Tutup informasi musik">×</button>
    </div>}
  </>;
}
