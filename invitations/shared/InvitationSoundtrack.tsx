"use client";
import { forwardRef, useImperativeHandle, useState } from "react";
import type { InvitationData } from "../types";
import { useInvitationMusic } from "./useInvitationMusic";
export type MusicHandle = { play: () => Promise<void> };
export const InvitationSoundtrack = forwardRef<
  MusicHandle,
  { music: InvitationData["music"]; opened: boolean; styles: Record<string, string> }
>(function InvitationSoundtrack({ music, opened, styles: s }, ref) {
  const engine = useInvitationMusic(music);
  const [buffering, setBuffering] = useState(false);
  useImperativeHandle(ref, () => ({ play: engine.play }), [engine.play]);
  if (!music.src || music.enabled === false) return null;
  return (
    <>
      <audio
        ref={engine.audio}
        src={music.src}
        loop={music.loop}
        preload="none"
        onPlay={() => setBuffering(true)}
        onWaiting={() => setBuffering(!engine.audio.current?.paused)}
        onPlaying={() => { setBuffering(false); engine.setPlaying(true); }}
        onPause={() => {
          setBuffering(false);
          engine.cancel();
          engine.setPlaying(false);
        }}
        onEnded={() => { setBuffering(false); engine.setPlaying(false); }}
        onError={() => {
          setBuffering(false);
          engine.cancel();
          engine.setPlaying(false);
          engine.setNotice("File musik tidak tersedia.");
        }}
      />
      {opened && (
        <div data-music className={s.music}>
          <button
            type="button"
            className={s.musicToggle}
            aria-label={engine.playing || buffering ? "Jeda musik" : "Putar musik"}
            aria-pressed={engine.playing || buffering}
            onClick={() => (buffering ? engine.audio.current?.pause() : engine.playing ? engine.pause() : void engine.play())}
          >
            <i className={`${s.disc} ${engine.playing && !buffering ? s.spinning : ""}`} aria-hidden="true" />
            <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
              <path d={engine.playing || buffering ? "M3 2h2v8H3zm4 0h2v8H7z" : "M3 1l8 5-8 5z"} />
            </svg>
          </button>
          <details
            className={s.musicSettings}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false;
            }}
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                event.currentTarget.open = false;
                event.currentTarget.querySelector("summary")?.focus();
              }
            }}
          >
            <summary aria-label="Pengaturan musik">
              <svg
                width="19"
                height="19"
                viewBox="0 0 24 24"
                stroke="currentColor"
                fill="none"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <path d="M3 8h5m4 0h9M3 16h9m4 0h5" />
                <circle cx="10" cy="8" r="2" />
                <circle cx="14" cy="16" r="2" />
              </svg>
            </summary>
            <div className={s.musicPanel}>
              <strong>{music.title || "Wedding soundtrack"}</strong>
              {music.volumeControl && (
                <label>
                  Volume · {Math.round(engine.volume * 100)}%
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step=".05"
                    value={engine.volume}
                    onChange={(e) => engine.changeVolume(Number(e.target.value))}
                  />
                </label>
              )}
              <small>{buffering ? "Memuat musik…" : engine.playing ? "Sedang diputar" : "Musik dijeda"}</small>
            </div>
          </details>
          <span role="status">{engine.notice || (buffering ? "Memuat musik…" : "")}</span>
        </div>
      )}
    </>
  );
});
