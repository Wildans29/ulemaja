import type { ReactNode } from "react";
import type { InvitationData, Schedule } from "../types";

export function EventDetails({ schedules, children }: { schedules: Schedule[]; children: (event: Schedule, index: number) => ReactNode }) {
  return schedules.map(children);
}

export function GoogleMaps({ venue, embed = false, className, children }: {
  venue: InvitationData["venue"]; embed?: boolean; className?: string; children?: ReactNode;
}) {
  const destination = encodeURIComponent(venue.mapQuery || venue.address);
  if (embed) return <iframe title={`Lokasi: ${venue.name}`} src={`https://www.google.com/maps?q=${destination}&output=embed`}
    width="100%" height="100%" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />;
  return <a href={`https://www.google.com/maps/dir/?api=1&destination=${destination}`} target="_blank" rel="noreferrer" className={className}>{children ?? "Petunjuk arah ↗"}</a>;
}
