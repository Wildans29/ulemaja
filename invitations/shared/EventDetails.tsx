import type { ReactNode } from "react";
import type { InvitationData, Schedule } from "../types";

export function EventDetails({ schedules, children }: { schedules: Schedule[]; children: (event: Schedule, index: number) => ReactNode }) {
  return schedules.map(children);
}

export function VenueMap({venue}: {venue: InvitationData["venue"]}) {
  const query = encodeURIComponent(venue.mapQuery || venue.address);
  return <div className="mx-auto mt-5 w-full max-w-3xl">
    <div className="h-56 overflow-hidden rounded-sm bg-stone-200 md:h-72"><GoogleMaps venue={venue} embed/></div>
    <div className="flex flex-wrap justify-center gap-3 py-3 text-sm">
      <a className="inline-flex min-h-11 items-center underline" href={`https://www.google.com/maps/search/?api=1&query=${query}`} target="_blank" rel="noreferrer">Buka Google Maps ↗</a>
      <GoogleMaps venue={venue} className="inline-flex min-h-11 items-center underline">Petunjuk arah ↗</GoogleMaps>
    </div>
  </div>;
}

export function GoogleMaps({ venue, embed = false, className, children }: {
  venue: InvitationData["venue"]; embed?: boolean; className?: string; children?: ReactNode;
}) {
  const destination = encodeURIComponent(venue.mapQuery || venue.address);
  if (embed) return <iframe title={`Lokasi: ${venue.name}`} src={`https://www.google.com/maps?q=${destination}&output=embed`}
    width="100%" height="100%" loading="lazy" referrerPolicy="no-referrer" allowFullScreen />;
  return <a href={`https://www.google.com/maps/dir/?api=1&destination=${destination}`} target="_blank" rel="noreferrer" className={className}>{children ?? "Petunjuk arah ↗"}</a>;
}
