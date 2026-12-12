"use client";
import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { InvitationImage } from "../types";
import type { ImageProps } from "next/image";

export function GalleryImage({loadingLabel, ...props}: ImageProps & { loadingLabel?: string }) {
  const [failed, setFailed] = useState<ImageProps["src"]>();
  const [loaded,setLoaded] = useState<ImageProps["src"]>();
  if (failed === props.src) return <span role="img" aria-label={props.alt || "Gambar belum tersedia"}
    style={props.fill ? {position:"absolute",inset:0} : {aspectRatio:`${props.width} / ${props.height}`}}
    className="grid w-full place-content-center bg-stone-100 p-4 text-center text-sm text-stone-800">
    {props.alt || "Gambar belum tersedia"}
  </span>;
  return <>{loadingLabel && loaded !== props.src && <span role="status" className="font-serif text-xl italic text-stone-600">{loadingLabel}</span>}
    <Image {...props} aria-busy={loaded !== props.src} alt={props.alt} onLoad={()=>setLoaded(props.src)} onError={() => setFailed(props.src)}/></>;
}

interface GalleryControls {
  photo: InvitationImage;
  index: number;
  select: (index: number) => void;
  open: (index: number, trigger: HTMLButtonElement) => void;
}

export function Gallery({ images: gallery, fullscreen, children }: { images: InvitationImage[]; fullscreen?: boolean; children: (controls: GalleryControls) => ReactNode }) {
  const [index, select] = useState(0);
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null);
  const [galleryTrigger, setGalleryTrigger] = useState<HTMLButtonElement | null>(null);
  function open(index: number, trigger: HTMLButtonElement) {
    setGalleryTrigger(trigger);
    setSelectedPhoto(index);
  }
  if (!gallery.length) return null;
  const current = index < gallery.length ? index : 0;
  return <>
    {children({ photo: gallery[current], index: current, select, open })}
    {selectedPhoto !== null && gallery[selectedPhoto] && <GalleryLightbox fullscreen={fullscreen} gallery={gallery} selectedPhoto={selectedPhoto} setSelectedPhoto={setSelectedPhoto} galleryTrigger={galleryTrigger} />}
  </>;
}

export function GalleryLightbox({ gallery, selectedPhoto, setSelectedPhoto, galleryTrigger, fullscreen }: {
  fullscreen?: boolean;
  gallery: InvitationImage[]; selectedPhoto: number; setSelectedPhoto: React.Dispatch<React.SetStateAction<number | null>>; galleryTrigger: HTMLButtonElement | null;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchStart = useRef<{x: number; y: number} | null>(null);
  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedPhoto(null);
      }

      if (event.key === "ArrowRight") {
        setSelectedPhoto((current) => (current === null ? null : (current + 1) % gallery.length));
      }

      if (event.key === "ArrowLeft") {
        setSelectedPhoto((current) => (current === null ? null : (current - 1 + gallery.length) % gallery.length));
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);

    return () => {
      dialog?.close();
      document.body.style.overflow = previousOverflow;
      galleryTrigger?.focus({ preventScroll: true });
      window.removeEventListener("keydown", handleKey);
    };
  }, [gallery.length, setSelectedPhoto, galleryTrigger]);
  return (
    <dialog ref={dialogRef} aria-label="Galeri kenangan" onCancel={() => setSelectedPhoto(null)} className="fixed inset-0 m-0 h-dvh w-screen max-h-none max-w-none z-[90] flex items-center justify-center bg-[#17231D]/95 p-5 backdrop-blur-md" onClick={() => setSelectedPhoto(null)}>
      <button type="button" aria-label="Tutup galeri" onClick={() => setSelectedPhoto(null)} className="absolute h-12 w-12 right-6 top-5 text-4xl text-white">
        ×
      </button>

      <button
        type="button"
        aria-label="Foto sebelumnya"
        hidden={gallery.length < 2}
        onClick={(event) => {
          event.stopPropagation();
          setSelectedPhoto((selectedPhoto - 1 + gallery.length) % gallery.length);
        }}
        className="absolute left-3 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-[#1C3028]/80 text-white sm:left-8"
      >
        ←
      </button>

      <div
        key={selectedPhoto}
        className={fullscreen ? "relative flex h-[calc(100dvh-9rem)] w-full items-center justify-center" : "relative flex aspect-[4/5] max-h-[75vh] w-full max-w-md animate-[botanicalNumber_0.4s_ease-out] items-center justify-center overflow-hidden bg-[#E8DFD0]"}
        onClick={(event) => event.stopPropagation()}
        onTouchStart={event => {
          const point = event.touches[0];
          touchStart.current = event.touches.length === 1 ? {x: point.clientX, y: point.clientY} : null;
        }}
        onTouchCancel={() => { touchStart.current = null; }}
        onTouchEnd={event => {
          const start = touchStart.current;
          touchStart.current = null;
          if (!start) return;
          const end = event.changedTouches[0];
          const dx = end.clientX - start.x;
          if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(end.clientY - start.y)) {
            setSelectedPhoto((selectedPhoto + (dx < 0 ? 1 : -1) + gallery.length) % gallery.length);
          }
        }}
      >
        <GalleryImage fill loadingLabel="Memuat gambar…"
          sizes={fullscreen ? "100vw" : "(max-width: 488px) 92vw, 448px"} src={gallery[selectedPhoto].src}
          alt={gallery[selectedPhoto].alt}
          className="absolute inset-0 h-full w-full object-contain"
        />
      </div>

      <button
        type="button"
        aria-label="Foto berikutnya"
        hidden={gallery.length < 2}
        onClick={(event) => {
          event.stopPropagation();
          setSelectedPhoto((selectedPhoto + 1) % gallery.length);
        }}
        className="absolute right-3 flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-[#1C3028]/80 text-white sm:right-8"
      >
        →
      </button>

      <p aria-live="polite" className="absolute bottom-5 text-center text-xs tracking-widest text-white">{selectedPhoto + 1} / {gallery.length} · {gallery[selectedPhoto].title}</p>
    </dialog>
  );
}
