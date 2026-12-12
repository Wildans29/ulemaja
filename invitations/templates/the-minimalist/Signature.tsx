import type { InvitationData } from "../../types";
import s from "./signature.module.css";
export function Monogram({ data }: { data: InvitationData }) {
  const initials = data.people
    .slice(0, 2)
    .map((p) => Array.from(p.shortName.trim() || p.name.trim())[0] ?? "");
  return (
    <div className={s.monogram} aria-hidden="true">
      <span>{initials[0]}</span>
      <i>{initials[1]}</i>
    </div>
  );
}
