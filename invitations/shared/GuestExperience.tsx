"use client";
import Image from "next/image";
import { useState, useSyncExternalStore } from "react";
import type { InvitationData } from "../types";
import { CopyButton } from "./CopyButton";
import { calendarEvent, calendarFile, googleCalendar, guestName, guideVisible, streamUrl } from "./experience";
import s from "./experience.module.css";

export function LoveStory({data}: {data: InvitationData}) {
  const story = data.loveStory;
  if (!story?.enabled || !story.milestones.length) return null;
  return <section id="kisah" data-edition={data.templateId} className={s.story}>
    <small>LOVE STORY</small><h2>{story.title}</h2><ol>{[...story.milestones].sort((a,b)=>a.date.localeCompare(b.date)).map((item,i)=>
      <li key={`${item.date}-${i}`}><small>{String(i+1).padStart(2,"0")} / <time dateTime={item.date}>{Number.isFinite(Date.parse(item.date)) ? new Date(item.date).toLocaleDateString("id-ID",{dateStyle:"long",timeZone:"UTC"}) : item.date}</time></small>
        <h3>{item.title}</h3><p>{item.description}</p>
        {item.image && <Image src={item.image.src} alt={item.image.alt} width={480} height={300} sizes="(max-width:680px) 85vw, 400px"/>}
      </li>)}</ol></section>;
}

export function SaveTheDate({data,compact=false,label="SAVE THE DATE",uid}: {data: InvitationData;compact?:boolean;label?:string;uid?:string}) {
  const event = calendarEvent(data);
  if (!event) return null;
  function download() {
    if (!event) return;
    const file = new Blob([calendarFile(event,uid ?? data.templateId,new Date())],{type:"text/calendar;charset=utf-8"});
    const url = URL.createObjectURL(file);
    const a = document.createElement("a");
    a.href = url; a.download = `${data.templateId}.ics`; a.click();
    setTimeout(() => URL.revokeObjectURL(url),1000);
  }
  const formatter = new Intl.DateTimeFormat("id-ID",{timeZone:data.timeZone, dateStyle:"long", timeStyle:"short"});
  const actions = <div className={s.actions}><a href={googleCalendar(event,data.timeZone)} target="_blank" rel="noreferrer">Google Calendar ↗</a>
    <button type="button" onClick={download}>Unduh kalender (.ics)</button></div>;
  if (compact) return actions;
  return <article><small>{label}</small><h3>{event.title}</h3>
    <p>{formatter.formatRange(event.start,event.end)} · {data.timeZone}</p><p>{event.location}</p><p>{event.description}</p>
    {actions}</article>;
}

export function DressCode({data,label="DRESS CODE"}: {data: InvitationData;label?:string}) {
  const config = data.dressCode;
  if (!config?.enabled) return null;
  return <article><small>{label}</small><h3>{config.title}</h3><p>{config.instructions}</p><ul className={s.palette}>
    {config.palette.map(color=><li key={color.name}><i style={{backgroundColor:color.color}}/>{color.name}</li>)}</ul>
    {config.references?.map(image=><Image key={image.src} src={image.src} alt={image.alt} width={200} height={250}/>)}</article>;
}

export function LiveStreaming({data}: {data: InvitationData}) {
  const config = data.liveStreaming, url = streamUrl(data);
  if (!config || !url) return null;
  const date = new Date(config.schedule);
  return <article><small>{config.platform}</small><h3>{config.title}</h3><p>{config.description}</p>
    {Number.isFinite(+date) && <p>{date.toLocaleString("id-ID",{timeZone:data.timeZone})} · {data.timeZone}</p>}
    <div className={s.actions}><a href={url} target="_blank" rel="noreferrer">Buka siaran ↗</a></div></article>;
}

const subscribeLocation = (notify:()=>void) => {
  window.addEventListener("popstate",notify);
  return () => window.removeEventListener("popstate",notify);
};
export function ShareInvitation({data}: {data: InvitationData}) {
  const href = useSyncExternalStore(subscribeLocation,()=>window.location.href,()=>"");
  const [notice,setNotice] = useState("");
  const [selectedName,setSelectedName] = useState("");
  if (!data.sharing?.enabled || !href) return null;
  const current = new URL(href);
  const link = new URL(`/demo/${data.templateId}`,current.origin);
  const names = current.searchParams.getAll("to");
  const name = names.length === 1 ? guestName(names[0]) : "";
  const canPersonalize = name && data.sharing.includeGuest && data.personalization?.enabled;
  if (canPersonalize && selectedName === name) link.searchParams.set("to",name);
  const url = link.href;
  const native = typeof navigator.share === "function";
  return <article><small>BAGIKAN</small><h3>Bagikan undangan</h3><p>{link.searchParams.has("to") ? "Tautan ini menyertakan nama penerima." : "Kirim tautan undangan kepada keluarga atau sahabat."}</p>
    {canPersonalize && <label className="grid gap-1">Jenis tautan<select className="min-h-11 border p-2" value={link.searchParams.has("to") ? "personal" : "general"} onChange={event=>{setSelectedName(event.target.value==="personal" ? name : "");setNotice("");}}>
      <option value="general">Undangan umum</option><option value="personal">Undangan untuk {name}</option>
    </select></label>}
    <div className={s.actions}><CopyButton key={url} text={url} label="Salin tautan" success="Tautan undangan berhasil disalin."/>
      <a href={`https://wa.me/?text=${encodeURIComponent(url)}`} target="_blank" rel="noreferrer">WhatsApp ↗</a>
      {native && <button type="button" onClick={async()=>{
        try { await navigator.share({title:data.metadata.subject,url}); setNotice("Undangan dibagikan."); }
        catch(error) { setNotice(error instanceof Error && error.name==="AbortError" ? "" : "Tidak dapat membagikan. Gunakan Salin tautan."); }
      }}>Bagikan lewat perangkat</button>}</div><p role="status">{notice}</p></article>;
}

export function GuestGuide({data}: {data: InvitationData}) {
  if (!guideVisible(data)) return null;
  return <section id="panduan" className={s.guide}><small>UNTUK TAMU</small><h2>Panduan kehadiran</h2><div className={s.grid}>
    <SaveTheDate data={data}/><DressCode data={data}/><LiveStreaming data={data}/><ShareInvitation data={data}/>
  </div></section>;
}
