"use client";
import { useEffect, useRef, useState } from "react";
import type { InvitationData } from "../types";

export function MusicPlayer({music}: {music: InvitationData["music"]}) {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing,setPlaying] = useState(false);
  const [failed,setFailed] = useState(false);
  const [notice,setNotice] = useState("");
  useEffect(() => {
    const element = audio.current;
    return () => { element?.pause(); };
  }, [music.src]);
  if (!music.src || music.enabled === false) return null;
  async function toggle() {
    if (!audio.current) return;
    if (playing) { audio.current.pause(); return; }
    try { await audio.current.play(); setNotice(""); }
    catch { setNotice("Audio tidak dapat diputar di perangkat ini."); }
  }
  return <details className="fixed right-3 z-30 max-w-[85vw] rounded-xl border border-stone-400 bg-stone-950 p-2 text-sm text-stone-50 shadow-lg" style={{bottom:"max(.75rem,env(safe-area-inset-bottom))"}}>
    <summary className="min-h-11 cursor-pointer p-3">Musik {playing && <span aria-hidden="true" className="motion-safe:animate-pulse">♫</span>}</summary>
    <audio ref={audio} preload="none" src={music.src} loop={music.loop} onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)} onEnded={()=>setPlaying(false)} onError={()=>{setPlaying(false);setFailed(true);setNotice("Musik tidak tersedia.");}}/>
    <p>{music.title || "Musik undangan"}</p><button type="button" disabled={failed} aria-pressed={playing} className="min-h-11 underline" onClick={toggle}>{playing ? "Jeda musik" : "Putar musik"}</button>
    {music.volumeControl && <label className="grid">Volume<input type="range" min="0" max="1" step="0.05" defaultValue="1" onChange={e=>{if(audio.current) audio.current.volume=Number(e.target.value);}}/></label>}
    <p role="status">{notice}</p>
  </details>;
}
