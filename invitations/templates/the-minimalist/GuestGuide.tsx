import type { InvitationData } from "../../types";
import { SaveTheDate, DressCode, LiveStreaming, ShareInvitation } from "../../shared/GuestExperience";
import { guideVisible } from "../../shared/experience";
import s from "./signature.module.css";
export function GuestGuide({ data }: { data: InvitationData }) {
  if (!guideVisible(data)) return null;
  return (
    <section id="panduan" className={s.guide}>
      <header>
        <small>THE GUEST EDITION</small>
        <h2>Little details.</h2>
        <p>Panduan kehadiran untuk hari istimewa kami.</p>
      </header>
      <div className={s.guideGrid}>
        <SaveTheDate data={data} />
        <DressCode data={data} />
        <LiveStreaming data={data} />
        <ShareInvitation data={data} />
      </div>
    </section>
  );
}
