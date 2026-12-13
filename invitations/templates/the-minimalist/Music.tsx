"use client";
import { forwardRef } from "react";
import { InvitationSoundtrack, type MusicHandle } from "../../shared/InvitationSoundtrack";
import type { InvitationData } from "../../types";
import styles from "./navigation.module.css";

export type { MusicHandle };
export const Music = forwardRef<MusicHandle, { music: InvitationData["music"]; opened: boolean }>(
  function Music(props, ref) {
    return <InvitationSoundtrack {...props} ref={ref} styles={styles} />;
  },
);
