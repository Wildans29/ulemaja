"use client";
import { forwardRef, useImperativeHandle } from "react";
import type { InvitationData } from "../../types";
import { useInvitationMusic } from "../../shared/useInvitationMusic";
import s from "./navigation.module.css";
export type MusicHandle = { play: () => Promise<void> };
export const Music = forwardRef<MusicHandle, { music: InvitationData["music"]; opened: boolean }>(function Music({ music, opened }, ref) {
  const engine = useInvitationMusic(music);
  useImperativeHandle(ref, () => ({ play: engine.play }), [engine.play]);
  if (!music.src || music.enabled === false) return null;
  return <>
    <audio ref={engine.audio} src={music.src} loop={music.loop} preload="metadata" onPlay={() => engine.setPlaying(true)} onPause={() => {engine.cancel(); engine.setPlaying(false);}} onEnded={() => engine.setPlaying(false)} onError={() => {engine.cancel(); engine.setPlaying(false); engine.setNotice("File musik tidak tersedia.");}} />
    {opened && <div className={s.music}>
      <button type="button" className={s.musicToggle} aria-label={engine.playing ? "Jeda musik" : "Putar musik"} aria-pressed={engine.playing} onClick={() => engine.playing ? engine.pause() : void engine.play()}>
        <i className={`${s.disc} ${engine.playing ? s.spinning : ""}`} aria-hidden="true"/><b aria-hidden="true">{engine.playing ? "Ⅱ" : "▶"}</b>
      </button>
      <details className={s.musicSettings}><summary aria-label="Pengaturan musik">♫</summary><div className={s.musicPanel}><strong>{music.title || "Wedding soundtrack"}</strong>{music.volumeControl && <label>Volume · {Math.round(engine.volume*100)}%<input type="range" min="0" max="1" step=".05" value={engine.volume} onChange={e => engine.changeVolume(Number(e.target.value))}/></label>}<small>{engine.playing ? "Sedang diputar" : "Musik dijeda"}</small></div></details>
      <span role="status">{engine.notice}</span>
    </div>}
  </>;
});
