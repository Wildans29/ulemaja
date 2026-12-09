"use client";
import Image from "next/image";
import { useState, type ReactNode } from "react";

export function PreviewSwitch({children,desktop,name}: {children:ReactNode; desktop:string; name:string}) {
  const [wide,setWide] = useState(false);
  return <div><div role="group" aria-label="Ukuran pratinjau" className="mb-4 flex gap-2">
    {["Ponsel","Desktop"].map((label,i)=><button key={label} type="button" aria-pressed={wide === Boolean(i)} onClick={()=>setWide(Boolean(i))} className="min-h-11 rounded-full border px-5 text-sm aria-pressed:bg-[#263b32] aria-pressed:text-white">{label}</button>)}
  </div>{wide ? <Image src={desktop} alt={`Tampilan desktop ${name}`} width={1200} height={630} sizes="(min-width:768px) 52vw, 90vw" className="h-auto w-full rounded-xl border"/> : children}</div>;
}
